#!/usr/bin/env python3
"""Extract embedded ManifestResource payloads from a .NET PE assembly."""

import argparse
import struct
from pathlib import Path


TABLE_BITS = {
    "ResolutionScope": 2,
    "TypeDefOrRef": 2,
    "HasConstant": 2,
    "HasCustomAttribute": 5,
    "HasFieldMarshal": 1,
    "HasDeclSecurity": 2,
    "MemberRefParent": 3,
    "HasSemantics": 1,
    "MethodDefOrRef": 1,
    "MemberForwarded": 1,
    "Implementation": 2,
    "CustomAttributeType": 3,
    "TypeOrMethodDef": 1,
}

TABLES = {
    0: ("U2", "String", "String", "Guid", "Guid", "Guid"),
    1: ("ResolutionScope", "String", "String"),
    2: ("U4", "String", "String", "TypeDefOrRef", 4, 6),
    3: (4,),
    4: ("U2", "String", "Blob"),
    5: (6,),
    6: ("U4", "U2", "U2", "String", "Blob", 8),
    8: (8,),
    9: ("U2", "U2", "String"),
    10: (2, "TypeDefOrRef"),
    11: ("MemberRefParent", "String", "Blob"),
    12: ("U2", "HasConstant", "Blob"),
    13: ("HasCustomAttribute", "CustomAttributeType", "Blob"),
    14: ("HasFieldMarshal", "Blob"),
    15: ("U2", "HasDeclSecurity", "Blob"),
    16: ("U2", "U4", 2),
    17: ("U4", 4),
    18: ("Blob",),
    19: (2, 20),
    20: (20,),
    21: ("U2", "String", "TypeDefOrRef"),
    22: (2, 24),
    23: (24,),
    24: ("U2", "String", "Blob"),
    25: ("U2", 6, "HasSemantics"),
    26: (2, "MethodDefOrRef", "MethodDefOrRef"),
    27: ("String",),
    28: ("Blob",),
    29: ("U2", "MemberForwarded", "String", 27),
    30: ("U4", 4),
    31: ("U4", "U4"),
    32: ("U4",),
    33: ("U4", "U2", "U2", "U2", "U2", "U4", "Blob", "String", "String"),
    34: ("U4",),
    35: ("U4", "U4", "U4"),
    36: ("U2", "U2", "U2", "U2", "U4", "Blob", "String", "String", "Blob"),
    37: ("U4", 36),
    38: ("U4", "U4", "U4", 36),
    39: ("U4", "String", "Blob"),
    40: ("U4", "U4", "String", "Implementation"),
    41: (2, 2),
    42: ("U2", "U2", "TypeOrMethodDef", "String"),
    43: ("MethodDefOrRef", "Blob"),
    44: (42, "TypeDefOrRef"),
}


def u16(data, offset):
    return struct.unpack_from("<H", data, offset)[0]


def u32(data, offset):
    return struct.unpack_from("<I", data, offset)[0]


def u64(data, offset):
    return struct.unpack_from("<Q", data, offset)[0]


def zstr(data, offset):
    end = data.index(0, offset)
    return data[offset:end].decode("utf-8")


class Assembly:
    def __init__(self, path):
        self.data = Path(path).read_bytes()
        self.sections = []
        self._parse_pe()
        self._parse_metadata()
        self.resources_offset, self.resources_size = self._rva(u32(self.data, self.clr + 24)), \
            u32(self.data, self.clr + 28)

    def _parse_pe(self):
        pe = u32(self.data, 0x3C)
        if self.data[pe:pe + 4] != b"PE\0\0":
            raise ValueError("Not a PE assembly")
        optional = pe + 24
        if u16(self.data, optional) != 0x10B:
            raise ValueError("Only PE32 managed assemblies are supported")
        self.clr = self._temporary_rva_offset()
        sections = u16(self.data, pe + 6)
        optional_size = u16(self.data, pe + 20)
        section_base = optional + optional_size
        for index in range(sections):
            offset = section_base + index * 40
            name = self.data[offset:offset + 8].rstrip(b"\0").decode("ascii")
            virtual_size, virtual_address = u32(self.data, offset + 8), u32(self.data, offset + 12)
            raw_size, raw_offset = u32(self.data, offset + 16), u32(self.data, offset + 20)
            self.sections.append((virtual_address, max(virtual_size, raw_size), raw_offset, name))
        # Resolve CLR RVA once sections are known.
        optional = pe + 24
        clr_rva = u32(self.data, optional + 208)
        if not clr_rva:
            raise ValueError("Assembly has no CLR runtime header")
        self.clr = self._rva(clr_rva)

    def _temporary_rva_offset(self):
        return 0

    def _rva(self, rva):
        for virtual_address, size, raw_offset, _ in self.sections:
            if virtual_address <= rva < virtual_address + size:
                return raw_offset + rva - virtual_address
        raise ValueError(f"RVA outside sections: 0x{rva:x}")

    def _parse_metadata(self):
        metadata_rva = u32(self.data, self.clr + 8)
        metadata = self._rva(metadata_rva)
        if self.data[metadata:metadata + 4] != b"BSJB":
            raise ValueError("CLR metadata signature not found")
        version_length = u32(self.data, metadata + 12)
        cursor = metadata + 16 + version_length
        cursor = (cursor + 3) & ~3
        cursor += 2
        stream_count = u16(self.data, cursor)
        cursor += 2
        self.streams = {}
        for _ in range(stream_count):
            offset, size = u32(self.data, cursor), u32(self.data, cursor + 4)
            cursor += 8
            name = zstr(self.data, cursor)
            cursor += len(name) + 1
            cursor = (cursor + 3) & ~3
            self.streams[name] = (metadata + offset, size)
        tables_offset, _ = self.streams["#~"]
        strings_offset, strings_size = self.streams["#Strings"]
        self.strings = self.data[strings_offset:strings_offset + strings_size]
        self.heaps = {
            "String": 4 if self.data[tables_offset + 6] & 0x01 else 2,
            "Guid": 4 if self.data[tables_offset + 6] & 0x02 else 2,
            "Blob": 4 if self.data[tables_offset + 6] & 0x04 else 2,
        }
        valid, = struct.unpack_from("<Q", self.data, tables_offset + 8)
        cursor = tables_offset + 24
        self.row_counts = {}
        for table in range(64):
            if valid & (1 << table):
                self.row_counts[table] = u32(self.data, cursor)
                cursor += 4
        self.table_offsets = {}
        for table in sorted(self.row_counts):
            self.table_offsets[table] = cursor
            cursor += self.row_counts[table] * self._row_size(table)
        self.table_heap = self.streams

    def _index_size(self, table):
        return 4 if self.row_counts.get(table, 0) >= 0x10000 else 2

    def _coded_index_size(self, name):
        tags = TABLE_BITS[name]
        rows = {
            "ResolutionScope": [0, 27, 35, 1],
            "TypeDefOrRef": [2, 1, 28],
            "HasConstant": [4, 8 + 1, 24],
            "HasFieldMarshal": [4, 8 + 1],
            "HasCustomAttribute": [6, 4, 1, 2, 8 + 1, 9, 10, 11, 12, 13, 14, 15, 23,
                                    20, 17, 26, 27, 28, 32, 35, 36, 38, 39, 40, 41],
            "HasDeclSecurity": [2, 6, 33],
            "MemberRefParent": [2, 1, 27, 6, 28],
            "HasSemantics": [20, 24],
            "MethodDefOrRef": [6, 11],
            "MemberForwarded": [4, 6],
            "Implementation": [39, 35, 40],
            "CustomAttributeType": [6, 11],
            "TypeOrMethodDef": [2, 6],
        }[name]
        return 4 if max((self.row_counts.get(table, 0) for table in rows), default=0) >= (1 << (16 - tags)) else 2

    def _column_size(self, column):
        if isinstance(column, int):
            return self._index_size(column)
        if column == "U2":
            return 2
        if column == "U4":
            return 4
        if column in ("String", "Guid", "Blob"):
            return self.heaps[column]
        return self._coded_index_size(column)

    def _row_size(self, table):
        if table not in TABLES:
            raise ValueError(f"Unsupported metadata table {table}")
        columns = list(TABLES[table])
        size = 0
        for column in columns:
            size += self._column_size(column)
        return size

    def _read_index(self, offset, size):
        return u16(self.data, offset) if size == 2 else u32(self.data, offset)

    def string(self, index):
        if not index:
            return ""
        end = self.strings.index(0, index)
        return self.strings[index:end].decode("utf-8")

    def resources(self):
        table = 40
        if table not in self.row_counts:
            return []
        resources_rva_offset = self.resources_offset
        offset = self.table_offsets[table]
        row_size = sum(self._column_size(column) for column in TABLES[table])
        expected = self.row_counts[table]
        sample_rows = (0, 1, expected // 4, expected // 2, expected - 2, expected - 1)
        if not self._valid_resource_rows(offset, row_size, sample_rows):
            offset = self._locate_resource_table(row_size, expected)
        item = []
        sizes = [self._column_size(column) for column in TABLES[table]]
        for _ in range(self.row_counts[table]):
            relative = self._read_index(offset, sizes[0])
            flags = self._read_index(offset + sizes[0], sizes[1])
            name_index = self._read_index(offset + sum(sizes[:2]), sizes[2])
            implementation = self._read_index(offset + sum(sizes[:3]), sizes[3])
            start = resources_rva_offset + relative
            length = u32(self.data, start)
            item.append({
                "name": self.string(name_index),
                "flags": flags,
                "implementation": implementation,
                "data": self.data[start + 4:start + 4 + length],
            })
            offset += sum(sizes)
        return item

    def _valid_resource_rows(self, offset, row_size, rows):
        for row in rows:
            start = offset + row * row_size
            if start + row_size > len(self.data):
                return False
            name_index = u32(self.data, start + 8)
            implementation = u16(self.data, start + 12)
            if implementation or name_index >= len(self.strings):
                return False
            try:
                name = self.string(name_index)
            except (UnicodeDecodeError, ValueError):
                return False
            if not name or any(ord(char) < 32 for char in name):
                return False
        return True

    def _locate_resource_table(self, row_size, row_count):
        tables_offset = self.streams["#~"][0]
        strings_offset = self.streams["#Strings"][0]
        last = strings_offset - row_count * row_size
        samples = (0, 1, row_count // 4, row_count // 2, row_count - 2, row_count - 1)
        for offset in range(tables_offset, last, 2):
            if (self._valid_resource_rows(offset, row_size, samples)
                    and self._valid_resource_rows(offset, row_size, range(row_count))):
                return offset
        raise ValueError("ManifestResource table could not be located")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("assembly", type=Path)
    parser.add_argument("--output", type=Path)
    parser.add_argument("--list", action="store_true")
    args = parser.parse_args()
    assembly = Assembly(args.assembly)
    if args.list:
        for resource in assembly.resources():
            print(f'{resource["name"]}\t{len(resource["data"])} bytes')
        return 0
    if args.output is None:
        parser.error("--output is required unless --list is used")
    args.output.mkdir(parents=True, exist_ok=True)
    for resource in assembly.resources():
        name = Path(resource["name"]).name
        (args.output / name).write_bytes(resource["data"])
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
