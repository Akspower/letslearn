window.STUDIO_DATA.lessons.push(...[
  {
    "id": "queue-shutdown",
    "number": "47",
    "path": 1,
    "subject": "cpp",
    "topic": "CPP-21",
    "title": "Wake for a condition, then drain before shutdown",
    "subtitle": "Separate the sequential teaching model from native concurrency evidence.",
    "time": "40 min",
    "tag": "C++ \u00b7 Concurrency",
    "keywords": "Wake for a condition, then drain before shutdown threads mutex condition variable acquire release futures async cancellation",
    "file": "queue_shutdown_model.cpp",
    "code": "#include <cassert>\n#include <iostream>\n#include <optional>\n#include <queue>\n// Sequential state model only: real mutex/CV code is in native/concurrency.\nstruct QueueModel {\n    std::queue<int> items;bool closed=false;\n    bool push(int x){if(closed)return false;items.push(x);return true;}\n    void close(){closed=true;}\n    std::optional<int> take(){if(items.empty())return std::nullopt;int x=items.front();items.pop();return x;}\n    bool finished() const{return closed&&items.empty();}\n};\nint main(){QueueModel q;bool first=q.push(7),second=q.push(8);assert(first&&second);q.close();assert(!q.push(9));\n    while(auto value=q.take())std::cout<<*value<<' ';std::cout<<\"drained \"<<q.finished()<<'\\n';\n    QueueModel empty;assert(!empty.finished());empty.close();assert(empty.finished());\n}\n",
    "prerequisites": [
      "ownership-handles"
    ],
    "quick": "<p><strong>A condition variable is a notification mechanism, not stored work. The queue and shutdown flag are the durable state; the waiter checks them under the same mutex.</strong></p>",
    "understand": "<p>Analogy: a doorbell tells a worker to check the inbox. A ringing bell does not prove there is work, and an inbox can contain work before anyone rings.</p><h3>Read the real native protocol</h3><p>native/concurrency/check.cpp protects both items and closed with one mutex. pop waits for closed || !items.empty(). Waiting atomically releases the mutex and blocks, then reacquires it before returning. The predicate handles spurious wakeups and changes observed after another consumer gets the lock.</p><p>close marks the queue closed and wakes all waiters. Existing items are drained; only closed plus empty means end-of-stream. push after close is rejected. The owner joins the consumer before destroying shared state.</p>",
    "deep": "<h3>Browser versus native</h3><p>The browser example is a sequential shutdown-state model. Empty take does not block and is not proof that threaded waiting works. The native file uses actual std::thread, mutex and condition_variable, checking twenty 1,000-item runs and an empty-close waiter. Timing and interleaving are not fixed outputs.</p><h3>Design boundaries</h3><p>This native queue is unbounded and uses allocating std::queue operations. A production bounded queue needs a full condition, a policy for blocked producers on close, and a second predicate or appropriate notification strategy. A slow inference consumer can otherwise let memory grow without limit.</p><p>Never detach merely to avoid joining: captures and shared state may die while work continues. Destroying a joinable std::thread terminates. Thread construction and task failures need exception-safe ownership; this teaching main assumes successful setup. C++20 jthread adds joining and stop-token support, but a stop request is cooperative and does not automatically make every wait interruptible.</p><p>Keep all predicate state under a coherent synchronization protocol. Notify does not replace protected state. Avoid holding a queue lock during inference, callbacks or device waits. For multiple locks, define lock order or use a suitable combined locking facility; two individually correct mutexes can still deadlock.</p><p>Practice: add capacity and specify block, reject-new or drop-oldest. Test shutdown while full and while empty. Join before releasing frame storage, and keep GPU completion separate from CPU queue removal. Stress passes are evidence for exercised paths, not proof of absence of every race.</p>",
    "quiz": {
      "q": "When does the draining consumer finish?",
      "options": [
        "When close is called, even with queued items",
        "When closed and the queue is empty"
      ],
      "answer": 1,
      "why": "Close stops new arrivals; the chosen policy drains accepted items before finishing."
    },
    "cards": [
      [
        "Enqueue",
        "Durable state contains two items."
      ],
      [
        "Close",
        "No new items may enter."
      ],
      [
        "Drain",
        "Existing items remain valid work."
      ],
      [
        "Finish",
        "Closed and empty ends the consumer."
      ]
    ],
    "sources": [
      [
        "C++ working draft",
        "https://eel.is/c++draft/thread.condition.condvar"
      ]
    ],
    "scenarios": [
      {
        "id": "queue-shutdown",
        "title": "Wake for a condition, then drain before shutdown",
        "file": "queue_shutdown_model.cpp",
        "code": "#include <cassert>\n#include <iostream>\n#include <optional>\n#include <queue>\n// Sequential state model only: real mutex/CV code is in native/concurrency.\nstruct QueueModel {\n    std::queue<int> items;bool closed=false;\n    bool push(int x){if(closed)return false;items.push(x);return true;}\n    void close(){closed=true;}\n    std::optional<int> take(){if(items.empty())return std::nullopt;int x=items.front();items.pop();return x;}\n    bool finished() const{return closed&&items.empty();}\n};\nint main(){QueueModel q;bool first=q.push(7),second=q.push(8);assert(first&&second);q.close();assert(!q.push(9));\n    while(auto value=q.take())std::cout<<*value<<' ';std::cout<<\"drained \"<<q.finished()<<'\\n';\n    QueueModel empty;assert(!empty.finished());empty.close();assert(empty.finished());\n}\n",
        "output": "7 8 drained 1\n",
        "note": "Conceptual trace with explicitly labelled native steps. Browser execution is sequential, not a thread scheduler or hardware memory simulator.",
        "steps": [
          {
            "label": "Enqueue",
            "detail": "Durable state contains two items."
          },
          {
            "label": "Close",
            "detail": "No new items may enter."
          },
          {
            "label": "Drain",
            "detail": "Existing items remain valid work."
          },
          {
            "label": "Finish",
            "detail": "Closed and empty ends the consumer."
          }
        ],
        "frames": [
          {
            "expression": "Enqueue",
            "objects": [
              {
                "name": "Protocol state",
                "detail": "7,8"
              }
            ]
          },
          {
            "expression": "Close",
            "objects": [
              {
                "name": "Protocol state",
                "detail": "closed=true"
              }
            ]
          },
          {
            "expression": "Drain",
            "objects": [
              {
                "name": "Protocol state",
                "detail": "7 then 8"
              }
            ]
          },
          {
            "expression": "Finish",
            "objects": [
              {
                "name": "Protocol state",
                "detail": "join before destruction"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "atomic-publication",
    "number": "48",
    "path": 1,
    "subject": "cpp",
    "topic": "CPP-22",
    "title": "An atomic flag must publish the payload",
    "subtitle": "Separate the sequential teaching model from native concurrency evidence.",
    "time": "40 min",
    "tag": "C++ \u00b7 Concurrency",
    "keywords": "An atomic flag must publish the payload threads mutex condition variable acquire release futures async cancellation",
    "file": "publication_model.cpp",
    "code": "#include <cassert>\n#include <iostream>\n// Enumerates legal orderings in the one-shot release/acquire proof, not CPU behavior.\nint main(){unsigned legal=0;\n    for(int write=0;write<4;++write)for(int release=0;release<4;++release)\n    for(int acquire=0;acquire<4;++acquire)for(int read=0;read<4;++read){\n        if(write==release||write==acquire||write==read||release==acquire||release==read||acquire==read)continue;\n        if(write<release&&release<acquire&&acquire<read)++legal;\n    }\n    assert(legal==1);std::cout<<\"write -> release -> observing acquire -> read\\n\";\n    std::cout<<\"legal proof orderings \"<<legal<<'\\n';\n}\n",
    "prerequisites": [
      "ownership-handles"
    ],
    "quick": "<p><strong>A release store can publish preceding writes to a consumer whose acquire load observes that store. An atomic flag alone does not make unrelated memory safe.</strong></p>",
    "understand": "<p>Analogy: a sealed handoff record identifies when a prepared package is ready. The consumer must observe the matching handoff, not just an unrelated flag operation.</p><h3>One-shot proof</h3><p>The producer writes payload=42, then stores true with release. The consumer loops on an acquire load until it reads true from that store, then reads payload. The payload write is sequenced before release; release synchronizes with the observing acquire; acquire is sequenced before the payload read. Together these establish happens-before.</p><p>There is one producer write and one consumer read, no later mutation, and joining keeps storage alive. Those assumptions matter. Reusing a flag for many frames needs a more complete ownership and reuse protocol.</p>",
    "deep": "<h3>What weaker ordering changes</h3><p>Relaxed operations are atomic for that atomic object, but do not publish this non-atomic payload. Replacing both operations with relaxed removes the synchronization proof; the concurrent payload accesses can form a data race. Do not execute such a variant expecting one portable incorrect output. volatile is not a substitute for atomics or mutexes.</p><p>Sequential consistency supplies stronger ordering among participating atomic operations, but still does not repair dangling memory or a logically incorrect protocol. An atomic counter can safely count events with relaxed ordering when it is not also used to publish unrelated state; choose order from the required relation.</p><h3>What is actually tested</h3><p>The browser program enumerates the order constraints of the stated proof. It is not a weak-memory simulator and cannot test hardware reorderings. The native exercise performs 100 real one-shot publications with yield in the wait loop. Neither repeated success nor one processor architecture proves the memory model.</p><h3>Limits and next reasoning steps</h3><p>Busy waiting consumes CPU and offers no real-time scheduling guarantee. C++20 atomic wait/notify or a condition variable can avoid a pure spin, but require their own state/lifetime contract. Atomic does not universally imply lock-free; is_lock_free is target-dependent. Lock-free progress does not establish safe reclamation. False sharing concerns distinct hot variables sharing cache coherence traffic, not a language-level data race.</p><p>A bounded SPSC queue needs two directions of ordering: producer publication before consumer read, and consumer release of a slot before producer reuse. Multi-producer algorithms and ABA/reclamation need more than this flag. The deeper sections and native laboratories below explain those protocols separately; this single-threaded model is not evidence of concurrent execution.</p>",
    "quiz": {
      "q": "What connects the payload write to the consumer read?",
      "options": [
        "Any load of an atomic flag",
        "An acquire that observes the matching release publication"
      ],
      "answer": 1,
      "why": "The release/acquire relation plus sequenced-before edges establishes the payload happens-before chain."
    },
    "cards": [
      [
        "Prepare",
        "Producer writes ordinary data."
      ],
      [
        "Publish",
        "Release store follows the write."
      ],
      [
        "Observe",
        "Acquire must read the published value."
      ],
      [
        "Consume",
        "Payload read follows acquire."
      ]
    ],
    "sources": [
      [
        "C++ working draft",
        "https://eel.is/c++draft/atomics.order"
      ]
    ],
    "scenarios": [
      {
        "id": "atomic-publication",
        "title": "An atomic flag must publish the payload",
        "file": "publication_model.cpp",
        "code": "#include <cassert>\n#include <iostream>\n// Enumerates legal orderings in the one-shot release/acquire proof, not CPU behavior.\nint main(){unsigned legal=0;\n    for(int write=0;write<4;++write)for(int release=0;release<4;++release)\n    for(int acquire=0;acquire<4;++acquire)for(int read=0;read<4;++read){\n        if(write==release||write==acquire||write==read||release==acquire||release==read||acquire==read)continue;\n        if(write<release&&release<acquire&&acquire<read)++legal;\n    }\n    assert(legal==1);std::cout<<\"write -> release -> observing acquire -> read\\n\";\n    std::cout<<\"legal proof orderings \"<<legal<<'\\n';\n}\n",
        "output": "write -> release -> observing acquire -> read\nlegal proof orderings 1\n",
        "note": "Conceptual trace with explicitly labelled native steps. Browser execution is sequential, not a thread scheduler or hardware memory simulator.",
        "steps": [
          {
            "label": "Prepare",
            "detail": "Producer writes ordinary data."
          },
          {
            "label": "Publish",
            "detail": "Release store follows the write."
          },
          {
            "label": "Observe",
            "detail": "Acquire must read the published value."
          },
          {
            "label": "Consume",
            "detail": "Payload read follows acquire."
          }
        ],
        "frames": [
          {
            "expression": "Prepare",
            "objects": [
              {
                "name": "Protocol state",
                "detail": "payload=42"
              }
            ]
          },
          {
            "expression": "Publish",
            "objects": [
              {
                "name": "Protocol state",
                "detail": "ready=true"
              }
            ]
          },
          {
            "expression": "Observe",
            "objects": [
              {
                "name": "Protocol state",
                "detail": "synchronizes-with"
              }
            ]
          },
          {
            "expression": "Consume",
            "objects": [
              {
                "name": "Protocol state",
                "detail": "happens-before established"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "async-ownership",
    "number": "49",
    "path": 1,
    "subject": "cpp",
    "topic": "CPP-24",
    "title": "A result handle is not a cancellation protocol",
    "subtitle": "Separate the sequential teaching model from native concurrency evidence.",
    "time": "40 min",
    "tag": "C++ \u00b7 Concurrency",
    "keywords": "A result handle is not a cancellation protocol threads mutex condition variable acquire release futures async cancellation",
    "file": "async_owner_model.cpp",
    "code": "#include <cassert>\n#include <iostream>\n#include <memory>\n#include <utility>\n// Sequential ownership demonstration; not a future or worker-thread simulation.\nint main(){auto owner=std::make_unique<int>(21);\n    auto task=[value=std::move(owner)]{return *value*2;};\n    assert(!owner);std::cout<<\"caller empty \"<<(!owner)<<'\\n';\n    const int result=task();assert(result==42);std::cout<<\"task result \"<<result<<'\\n';\n}\n",
    "prerequisites": [
      "ownership-handles"
    ],
    "quick": "<p><strong>Asynchronous work needs a lifetime contract, an error channel and a completion point. Moving ownership into the task keeps its resource alive; a future transports a result or exception.</strong></p>",
    "understand": "<p>Analogy: dispatching a parcel transfers responsibility to the delivery task; the receipt reports completion. Losing the receipt does not automatically cancel delivery.</p><h3>Native execution</h3><p>The native exercise launches std::async with explicit launch::async and a move-captured unique_ptr. The caller becomes empty. The task owns the integer, computes 42 and stores its result in shared state. future.get waits as needed, retrieves the result and consumes that future\u2019s state.</p><p>A second task throws runtime_error; its future rethrows the stored exception on get. This differs from an exception escaping an ordinary thread function, which causes termination unless caught there.</p>",
    "deep": "<h3>Launch and lifetime decisions</h3><p>The default async policy permits async or deferred execution. Deferred work runs when a qualifying wait/get invokes it, so default async does not promise a new concurrent worker. Use an explicit policy when your example depends on that distinction.</p><p>Destruction of the last future referencing an unfinished async-launched task\u2019s state can wait for completion. Discarding temporary futures can accidentally serialize work. A moved-from or consumed future must not be used as though it still had a valid state; check valid where appropriate. shared_future supports shared result observation, not automatic synchronization of a mutable pointee.</p><h3>Cancellation and scheduling</h3><p>future has no universal cancel operation. Cooperative cancellation needs a shared stop contract, checks at safe points, wakeup of blocked waits, and defined cleanup. A thread pool bounds worker count but still needs queue capacity, error reporting and shutdown/drain policy. std::async is not a specified bounded thread pool.</p><p>Coroutines separate suspension from execution context; a coroutine does not inherently create a thread. Captures, references and awaiter objects must survive suspension. A scheduler or executor decides where work resumes. These mechanisms need dedicated implementations and tests before this broad topic is complete.</p><h3>Browser and device boundary</h3><p>The browser example runs the move-captured callable synchronously, demonstrating ownership only. Actual futures, threads and exception delivery are native-only here. A CPU future returning after GPU submission does not prove device completion; bridge the device event explicitly before reusing its frame.</p><p>Practice: return a structured error instead of throwing, then design a cancelled status distinct from successful empty data. Retain every needed owner until completion, avoid reference capture of expired locals, and test shutdown with work still pending.</p>",
    "quiz": {
      "q": "Does dropping a future automatically cancel its task?",
      "options": [
        "Yes",
        "No"
      ],
      "answer": 1,
      "why": "Cancellation needs a separate cooperative protocol; async future destruction can instead wait."
    },
    "cards": [
      [
        "Own",
        "Caller starts with unique ownership."
      ],
      [
        "Transfer",
        "Move capture transfers into the callable."
      ],
      [
        "Execute",
        "Native async schedules; browser calls synchronously."
      ],
      [
        "Observe",
        "Native get retrieves result or throws stored error."
      ]
    ],
    "sources": [
      [
        "C++ working draft",
        "https://eel.is/c++draft/futures.async"
      ]
    ],
    "scenarios": [
      {
        "id": "async-ownership",
        "title": "A result handle is not a cancellation protocol",
        "file": "async_owner_model.cpp",
        "code": "#include <cassert>\n#include <iostream>\n#include <memory>\n#include <utility>\n// Sequential ownership demonstration; not a future or worker-thread simulation.\nint main(){auto owner=std::make_unique<int>(21);\n    auto task=[value=std::move(owner)]{return *value*2;};\n    assert(!owner);std::cout<<\"caller empty \"<<(!owner)<<'\\n';\n    const int result=task();assert(result==42);std::cout<<\"task result \"<<result<<'\\n';\n}\n",
        "output": "caller empty 1\ntask result 42\n",
        "note": "Conceptual trace with explicitly labelled native steps. Browser execution is sequential, not a thread scheduler or hardware memory simulator.",
        "steps": [
          {
            "label": "Own",
            "detail": "Caller starts with unique ownership."
          },
          {
            "label": "Transfer",
            "detail": "Move capture transfers into the callable."
          },
          {
            "label": "Execute",
            "detail": "Native async schedules; browser calls synchronously."
          },
          {
            "label": "Observe",
            "detail": "Native get retrieves result or throws stored error."
          }
        ],
        "frames": [
          {
            "expression": "Own",
            "objects": [
              {
                "name": "Protocol state",
                "detail": "21"
              }
            ]
          },
          {
            "expression": "Transfer",
            "objects": [
              {
                "name": "Protocol state",
                "detail": "caller empty"
              }
            ]
          },
          {
            "expression": "Execute",
            "objects": [
              {
                "name": "Protocol state",
                "detail": "result=42"
              }
            ]
          },
          {
            "expression": "Observe",
            "objects": [
              {
                "name": "Protocol state",
                "detail": "completion observed"
              }
            ]
          }
        ]
      }
    ]
  }
]);

{const lesson=window.STUDIO_DATA.lessons.find(x=>x.id==="queue-shutdown"); if(lesson)lesson.deep+="<h3>Deeper exercise \u00b7 bounded backpressure</h3><p>Study <a href=\"native/exercises/bounded_queue.cpp\">bounded_queue.cpp</a>. State table: open+empty pop waits; open+full push waits; closed+nonempty drains; closed+empty ends; closed push rejects. Predict what breaks if the writable predicate ignores closed or close notifies only readers. Both condition variables must wake at close; waits recheck predicates under the same mutex.</p><p>Run native/exercises/check.py: 20 drains of 1000 items, exact sum/count, zero capacity, repeated close, producer/consumer close races. Scheduling is nondeterministic, so tests do not prove a waiter was asleep before close. A process timeout detects hangs. Close and join all users before destruction. This deque-and-mutex queue is neither allocation-free nor a realtime or fairness guarantee.</p>";}
