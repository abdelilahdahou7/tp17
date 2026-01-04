# TP 17: Serialization Comparison (JSON vs XML vs Protobuf)

This project demonstrates and compares three serialization formats: **JSON**, **XML**, and **Protobuf** (Protocol Buffers) using Node.js.

## Overview

The script generates a dataset of 1000 employees and serializes it into the three formats. It then measures:
1.  **File Size**: Comparison of the storage footprint.
2.  **Encode Time**: Time taken to serialize the data.

## Prerequisites

- Node.js
- Dependencies: `protobufjs`, `xml2js`

## Installation

```bash
npm install
```

## Running the Comparison

```bash
node index.js
```

## Results

Below are the results obtained from a test run with 1000 employees:

```text
--- Serialization Comparison (JSON vs XML vs Protobuf) ---
JSON: Size = 51795 bytes, Encode Time = 0 ms
XML:  Size = 67860 bytes, Encode Time = 36 ms
Proto: Size = 27780 bytes, Encode Time = 11 ms

--- Summary ---
Protobuf is 1.86x smaller than JSON
Protobuf is 2.44x smaller than XML
```

### Conclusion
- **Protobuf** is the most efficient in terms of size (significantly smaller than both JSON and XML).
- **XML** is the largest due to verbose markup.
- **JSON** offers a balance but is still nearly 2x larger than Protobuf for this dataset.
