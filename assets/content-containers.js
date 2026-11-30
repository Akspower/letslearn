window.STUDIO_DATA.lessons.push({
  "id": "vector-lifetime",
  "number": "26",
  "path": 1,
  "subject": "cpp",
  "topic": "CPP-18",
  "title": "Storage is not a live element",
  "subtitle": "Predict when vector growth invalidates a camera pipeline\u2019s borrowed handles.",
  "time": "30 min",
  "tag": "C++ \u00b7 Containers",
  "keywords": "vector reserve resize capacity size iterator invalidation erase contiguous detection allocation",
  "file": "vector_lifetime.cpp",
  "code": "#include <cassert>\n#include <iostream>\n#include <vector>\nint main() {\n    std::vector<int> detections;\n    detections.reserve(4);\n    assert(detections.empty() && detections.capacity() >= 4);\n    std::cout << \"reserved, size \" << detections.size() << '\\n';\n    detections.push_back(10);\n    int* first = &detections[0];\n    detections.push_back(20);\n    assert(first == &detections[0]);\n    std::cout << \"stable first \" << *first << '\\n';\n    auto old_capacity = detections.capacity();\n    detections.reserve(old_capacity + 1);\n    // first is invalid now: do not dereference or compare it.\n    first = nullptr;\n    std::cout << \"reacquired \" << detections[0] << '\\n';\n    detections.resize(4, 7);\n    for (int value : detections) std::cout << value << ' ';\n    std::cout << '\\n';\n    detections.erase(detections.begin());\n    // Indices shift too: index zero now identifies a different detection.\n    std::cout << \"after erase \" << detections[0] << '\\n';\n    auto capacity_before_clear = detections.capacity();\n    detections.clear();\n    assert(detections.capacity() == capacity_before_clear);\n    std::cout << \"cleared size \" << detections.size() << '\\n';\n}\n",
  "prerequisites": [
    "ownership-handles"
  ],
  "quick": "<p><strong>Size counts live elements; capacity counts available element slots.</strong> reserve does not create elements. resize changes size. Reallocation invalidates every old element pointer, reference and iterator.</p><p>Analogy: reserving seats is not seating passengers. Limit: vector has precise object-lifetime rules, not just empty boxes.</p>",
  "understand": "<h3>Follow the experiment</h3><p>reserve(4) leaves size zero. Writing v[0] here is invalid, even if memory was allocated. push_back constructs an element. A second append within capacity preserves a pointer to the first element, although the old end iterator is invalidated.</p><p>reserve(capacity()+1) deliberately forces reallocation in this small example. Reacquire an element through the vector afterward. Never print or dereference a stale pointer to demonstrate its value.</p><h3>Erasing changes identity</h3><p>Erasing the first detection moves later values forward. An integer index survives as an integer, but may refer to a different detection. Use explicit stable IDs when identity matters.</p>",
  "deep": "<h3>Cost and ownership</h3><p>Vector stores elements contiguously. Indexed access is constant time; appending is amortized constant time, but a growth operation can move or copy all existing elements. Erasing near the beginning is linear. Capacity growth factors are implementation details; this lab does not assume doubling.</p><p>For a bounded detection batch, reserve once at a deliberate setup boundary. Do not reserve exactly size()+1 on every append: this can defeat amortized growth. Reserving does not make concurrent producer and consumer access safe.</p><h3>Pipeline connection</h3><p>A borrowed view into a vector must finish before storage changes or its owner dies. Reserving enough capacity only prevents some reallocations; erase, clear, destruction and data races still matter. A vector of unique_ptr objects can move its pointer wrappers during growth while the separately allocated pointees stay at their addresses; erasing an owning pointer can still destroy its pointee.</p><h3>Practice</h3><p>Change reserve(4) to reserve(1): remove the pointer-stability assertion and never dereference first after the second append unless you have proved no reallocation occurred. Change resize(4,7) to resize(1): explain which elements end their lifetimes. Add an explicit detection ID and show why erasing does not preserve index identity.</p><p>Interview check: clear retains capacity; shrink_to_fit is a nonbinding request. Neither capacity nor an address is proof that an object is alive.</p>",
  "quiz": {
    "q": "After an empty vector reserves 100 slots, what is its size?",
    "options": [
      "100",
      "0",
      "Implementation-defined"
    ],
    "answer": 1,
    "why": "reserve changes capacity, not the number of live elements."
  },
  "cards": [
    [
      "Size vs capacity?",
      "Live elements versus storage available before reallocation."
    ],
    [
      "Does reserve create elements?",
      "No. Use insertion or resize."
    ],
    [
      "Reallocation invalidates?",
      "All element pointers, references and iterators, including end."
    ],
    [
      "Can an index preserve identity after erase?",
      "No: later elements shift."
    ],
    [
      "Does reserve synchronize threads?",
      "No. Ownership and synchronization still need explicit design."
    ]
  ],
  "sources": [
    [
      "C++ working draft: vector capacity",
      "https://eel.is/c++draft/vector.capacity"
    ]
  ],
  "scenarios": [
    {
      "id": "vector_lifetime",
      "title": "Growth and handle validity",
      "file": "vector_lifetime.cpp",
      "code": "#include <cassert>\n#include <iostream>\n#include <vector>\nint main() {\n    std::vector<int> detections;\n    detections.reserve(4);\n    assert(detections.empty() && detections.capacity() >= 4);\n    std::cout << \"reserved, size \" << detections.size() << '\\n';\n    detections.push_back(10);\n    int* first = &detections[0];\n    detections.push_back(20);\n    assert(first == &detections[0]);\n    std::cout << \"stable first \" << *first << '\\n';\n    auto old_capacity = detections.capacity();\n    detections.reserve(old_capacity + 1);\n    // first is invalid now: do not dereference or compare it.\n    first = nullptr;\n    std::cout << \"reacquired \" << detections[0] << '\\n';\n    detections.resize(4, 7);\n    for (int value : detections) std::cout << value << ' ';\n    std::cout << '\\n';\n    detections.erase(detections.begin());\n    // Indices shift too: index zero now identifies a different detection.\n    std::cout << \"after erase \" << detections[0] << '\\n';\n    auto capacity_before_clear = detections.capacity();\n    detections.clear();\n    assert(detections.capacity() == capacity_before_clear);\n    std::cout << \"cleared size \" << detections.size() << '\\n';\n}\n",
      "output": "reserved, size 0\nstable first 10\nreacquired 10\n10 20 7 7 \nafter erase 20\ncleared size 0\n",
      "note": "Trace applies to the original source; edited code runs independently.",
      "steps": [
        {
          "label": "Reserve storage",
          "detail": "Capacity grows, but there are no live int elements yet. Index zero is invalid."
        },
        {
          "label": "Append within capacity",
          "detail": "Two live elements; first remains valid because the second append cannot reallocate."
        },
        {
          "label": "Force reallocation",
          "detail": "Request more than current capacity. All old element handles are invalid. Reacquire through the vector."
        },
        {
          "label": "Resize",
          "detail": "Two additional elements are initialized to seven."
        },
        {
          "label": "Erase",
          "detail": "Elements shift. Handles at or after the erased position are invalidated; an index is not an identity."
        },
        {
          "label": "Clear",
          "detail": "All elements are destroyed; capacity is retained."
        }
      ],
      "frames": [
        {
          "expression": "Reserve storage",
          "objects": [
            {
              "name": "detections",
              "detail": "size 0; capacity at least 4"
            }
          ]
        },
        {
          "expression": "Append within capacity",
          "objects": [
            {
              "name": "detections",
              "detail": "10, 20"
            }
          ]
        },
        {
          "expression": "Force reallocation",
          "objects": [
            {
              "name": "detections",
              "detail": "10, 20 in new storage"
            }
          ]
        },
        {
          "expression": "Resize",
          "objects": [
            {
              "name": "detections",
              "detail": "10, 20, 7, 7"
            }
          ]
        },
        {
          "expression": "Erase",
          "objects": [
            {
              "name": "detections",
              "detail": "20, 7, 7"
            }
          ]
        },
        {
          "expression": "Clear",
          "objects": [
            {
              "name": "detections",
              "detail": "size 0; retained capacity"
            }
          ]
        }
      ]
    }
  ]
});
