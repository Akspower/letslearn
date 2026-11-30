window.STUDIO_DATA.lessons.push(...[
  {
    "id": "ownership-handles",
    "number": "23",
    "path": 1,
    "subject": "cpp",
    "topic": "CPP-10",
    "title": "A pointer is not a lifetime guarantee.",
    "subtitle": "Trace unique ownership, shared ownership, weak observation and custom cleanup.",
    "time": "30 min",
    "tag": "C++ · Ownership",
    "keywords": "RAII unique_ptr shared_ptr weak_ptr custom deleter cycle lifetime get reset release lock use_count",
    "file": "ownership_handles.cpp",
    "code": "#include <iostream>\n#include <memory>\n#include <utility>\nstruct Frame { int id; explicit Frame(int n):id(n){std::cout<<\"acquire \"<<id<<'\\n';} ~Frame(){std::cout<<\"destroy \"<<id<<'\\n';} };\nstruct ReturnFrame {void operator()(Frame* p) const noexcept {if(p){std::cout<<\"return \"<<p->id<<'\\n';delete p;}}};\nstruct Node {std::shared_ptr<Node> next;std::weak_ptr<Node> previous;~Node(){std::cout<<\"node destroyed\\n\";}};\nint main(){\n    {\n        std::unique_ptr<Frame,ReturnFrame> capture(new Frame(7));\n        Frame* borrowed=capture.get();\n        auto consumer=std::move(capture);\n        std::cout<<\"source empty \"<<(!capture)<<\" borrow \"<<borrowed->id<<'\\n';\n        consumer.reset(); // borrowed now dangles: do not dereference it\n    }\n    std::weak_ptr<Frame> observer;\n    {\n        auto owner=std::make_shared<Frame>(8);observer=owner;\n        auto second=owner;\n        std::cout<<\"owners \"<<owner.use_count()<<'\\n';\n        owner.reset();\n        if(auto lease=observer.lock())std::cout<<\"locked \"<<lease->id<<'\\n';\n        second.reset();\n    }\n    std::cout<<\"expired \"<<observer.expired()<<'\\n';\n    {auto a=std::make_shared<Node>();auto b=std::make_shared<Node>();a->next=b;b->previous=a;}\n}\n",
    "scenarios": [
      {
        "id": "ownership_handles",
        "title": "Unique transfer, weak observation and a non-owning back edge",
        "file": "ownership_handles.cpp",
        "code": "#include <iostream>\n#include <memory>\n#include <utility>\nstruct Frame { int id; explicit Frame(int n):id(n){std::cout<<\"acquire \"<<id<<'\\n';} ~Frame(){std::cout<<\"destroy \"<<id<<'\\n';} };\nstruct ReturnFrame {void operator()(Frame* p) const noexcept {if(p){std::cout<<\"return \"<<p->id<<'\\n';delete p;}}};\nstruct Node {std::shared_ptr<Node> next;std::weak_ptr<Node> previous;~Node(){std::cout<<\"node destroyed\\n\";}};\nint main(){\n    {\n        std::unique_ptr<Frame,ReturnFrame> capture(new Frame(7));\n        Frame* borrowed=capture.get();\n        auto consumer=std::move(capture);\n        std::cout<<\"source empty \"<<(!capture)<<\" borrow \"<<borrowed->id<<'\\n';\n        consumer.reset(); // borrowed now dangles: do not dereference it\n    }\n    std::weak_ptr<Frame> observer;\n    {\n        auto owner=std::make_shared<Frame>(8);observer=owner;\n        auto second=owner;\n        std::cout<<\"owners \"<<owner.use_count()<<'\\n';\n        owner.reset();\n        if(auto lease=observer.lock())std::cout<<\"locked \"<<lease->id<<'\\n';\n        second.reset();\n    }\n    std::cout<<\"expired \"<<observer.expired()<<'\\n';\n    {auto a=std::make_shared<Node>();auto b=std::make_shared<Node>();a->next=b;b->previous=a;}\n}\n",
        "output": "acquire 7\nsource empty 1 borrow 7\nreturn 7\ndestroy 7\nacquire 8\nowners 2\nlocked 8\ndestroy 8\nexpired 1\nnode destroyed\nnode destroyed\n",
        "note": "Deterministic single-threaded trace. The diagram describes this source only; edited code executes independently.",
        "steps": [
          {
            "label": "Acquire",
            "detail": "capture uniquely owns frame 7. The deleter defines how the resource is returned."
          },
          {
            "label": "Borrow and transfer",
            "detail": "get() borrows without owning. Moving capture transfers ownership to consumer; the pointer still refers to the same live frame."
          },
          {
            "label": "Release",
            "detail": "consumer.reset() calls ReturnFrame and destroys frame 7. The borrowed address is now dangling and must not be used."
          },
          {
            "label": "Share",
            "detail": "owner and second share the frame-8 control block. observer is weak and does not keep the Frame alive."
          },
          {
            "label": "Lock",
            "detail": "lock() obtains a temporary shared owner if the object still exists. That local owner ends at the if statement."
          },
          {
            "label": "Break the back edge",
            "detail": "The last strong frame owner releases frame 8. The two Nodes use a weak previous edge, allowing both to be destroyed."
          }
        ],
        "frames": [
          {
            "expression": "Acquire",
            "objects": [
              {
                "name": "Ownership rule",
                "detail": "capture uniquely owns frame 7. The deleter defines how the resource is returned."
              }
            ]
          },
          {
            "expression": "Borrow and transfer",
            "objects": [
              {
                "name": "Ownership rule",
                "detail": "get() borrows without owning. Moving capture transfers ownership to consumer; the pointer still refers to the same live frame."
              }
            ]
          },
          {
            "expression": "Release",
            "objects": [
              {
                "name": "Ownership rule",
                "detail": "consumer.reset() calls ReturnFrame and destroys frame 7. The borrowed address is now dangling and must not be used."
              }
            ]
          },
          {
            "expression": "Share",
            "objects": [
              {
                "name": "Ownership rule",
                "detail": "owner and second share the frame-8 control block. observer is weak and does not keep the Frame alive."
              }
            ]
          },
          {
            "expression": "Lock",
            "objects": [
              {
                "name": "Ownership rule",
                "detail": "lock() obtains a temporary shared owner if the object still exists. That local owner ends at the if statement."
              }
            ]
          },
          {
            "expression": "Break the back edge",
            "objects": [
              {
                "name": "Ownership rule",
                "detail": "The last strong frame owner releases frame 8. The two Nodes use a weak previous edge, allowing both to be destroyed."
              }
            ]
          }
        ]
      },
      {
        "id": "frame_pool",
        "title": "Two-slot pool: move, reset and reuse",
        "file": "frame_pool.cpp",
        "code": "#include <array>\n#include <cassert>\n#include <iostream>\n#include <memory>\nstruct Pool {\n    std::array<bool,2> busy{};\n    int returns=0;\n};\nclass Lease {\n    std::shared_ptr<Pool> pool_;\n    int slot_=-1;\n    friend Lease acquire(const std::shared_ptr<Pool>&);\n    Lease(std::shared_ptr<Pool> pool,int slot):pool_(std::move(pool)),slot_(slot){}\npublic:\n    Lease()=default;\n    Lease(const Lease&)=delete;\n    Lease& operator=(const Lease&)=delete;\n    Lease(Lease&& other) noexcept:pool_(std::move(other.pool_)),slot_(other.slot_){other.slot_=-1;}\n    Lease& operator=(Lease&& other) noexcept {\n        if(this!=&other){reset();pool_=std::move(other.pool_);slot_=other.slot_;other.slot_=-1;}return *this;\n    }\n    ~Lease(){reset();}\n    void reset() noexcept {if(pool_){pool_->busy[slot_]=false;++pool_->returns;pool_.reset();slot_=-1;}}\n    int slot() const noexcept{return slot_;}\n};\nLease acquire(const std::shared_ptr<Pool>& pool){\n    for(int i=0;i<2;++i)if(!pool->busy[i]){pool->busy[i]=true;return Lease(pool,i);}\n    return {};\n}\nint main(){\n    auto pool=std::make_shared<Pool>();\n    auto a=acquire(pool),b=acquire(pool),full=acquire(pool);\n    assert(a.slot()==0 && b.slot()==1 && full.slot()==-1);\n    std::cout<<\"slots \"<<a.slot()<<' '<<b.slot()<<\" full \"<<full.slot()<<'\\n';\n    auto consumer=std::move(a);assert(a.slot()==-1);\n    assert(acquire(pool).slot()==-1); // a move does not return the slot\n    consumer.reset();consumer.reset();assert(pool->returns==1);\n    auto reused=acquire(pool);assert(reused.slot()==0);\n    b=std::move(reused); // releases slot 1 before taking slot 0\n    assert(pool->returns==2 && b.slot()==0 && reused.slot()==-1);\n    b.reset();assert(pool->returns==3 && !pool->busy[0] && !pool->busy[1]);\n    std::cout<<\"returns \"<<pool->returns<<\" all free\\n\";\n    auto early_return=[&pool](){auto local=acquire(pool);assert(local.slot()==0);return;};\n    early_return();assert(pool->returns==4 && !pool->busy[0]);\n    std::weak_ptr<Pool> observer=pool;\n    auto retained=acquire(pool);pool.reset();\n    assert(!observer.expired()); // the live lease retains its pool state\n    retained.reset();assert(observer.expired());\n}\n",
        "output": "slots 0 1 full -1\nreturns 3 all free\n",
        "note": "Single-threaded pool ownership model. It does not implement camera capture or device completion.",
        "steps": [
          {
            "label": "Fill the pool",
            "detail": "Two leases reserve slots 0 and 1. A third acquisition returns an empty lease."
          },
          {
            "label": "Transfer",
            "detail": "Moving a into consumer transfers its reservation. No slot becomes free yet."
          },
          {
            "label": "Return once",
            "detail": "Resetting consumer returns slot 0 once. Resetting an empty lease has no effect."
          },
          {
            "label": "Reuse",
            "detail": "The next acquisition reserves slot 0 again."
          },
          {
            "label": "Move assignment",
            "detail": "Assigning into b first returns its old slot 1, then takes slot 0."
          },
          {
            "label": "Finish",
            "detail": "Resetting b returns slot 0. Exactly three returns occurred and both slots are free."
          }
        ],
        "frames": [
          {
            "expression": "Fill the pool",
            "objects": [
              {
                "name": "Pool contract",
                "detail": "Two leases reserve slots 0 and 1. A third acquisition returns an empty lease."
              }
            ]
          },
          {
            "expression": "Transfer",
            "objects": [
              {
                "name": "Pool contract",
                "detail": "Moving a into consumer transfers its reservation. No slot becomes free yet."
              }
            ]
          },
          {
            "expression": "Return once",
            "objects": [
              {
                "name": "Pool contract",
                "detail": "Resetting consumer returns slot 0 once. Resetting an empty lease has no effect."
              }
            ]
          },
          {
            "expression": "Reuse",
            "objects": [
              {
                "name": "Pool contract",
                "detail": "The next acquisition reserves slot 0 again."
              }
            ]
          },
          {
            "expression": "Move assignment",
            "objects": [
              {
                "name": "Pool contract",
                "detail": "Assigning into b first returns its old slot 1, then takes slot 0."
              }
            ]
          },
          {
            "expression": "Finish",
            "objects": [
              {
                "name": "Pool contract",
                "detail": "Resetting b returns slot 0. Exactly three returns occurred and both slots are free."
              }
            ]
          }
        ]
      }
    ],
    "quick": "<h2>Ask who must release the resource</h2><p>A smart pointer expresses an ownership policy. Think of unique_ptr as one transferable return ticket; shared_ptr as jointly held responsibility; weak_ptr as a way to ask whether a ticket can still be obtained. A raw pointer is merely an address. The analogy does not imply shared ownership makes the object itself thread-safe.</p><p><strong>RAII:</strong> tie cleanup to object lifetime. It applies to file descriptors, locks, camera-buffer leases and mapped resources as well as allocated memory.</p>",
    "understand": "<h3>Unique ownership</h3><p>unique_ptr cannot be copied. Move construction transfers its stored pointer and deleter; the moved-from source becomes empty. get() observes the stored pointer without transferring ownership. reset() releases the old resource and optionally takes a new pointer. release() returns the pointer and stops managing it; it does not destroy the resource. A discarded release() result can leak.</p><h3>A custom deleter is a resource protocol</h3><p>The example deleter prints return then deletes a synthetic Frame. A real capture-buffer lease might return a buffer to a pool instead of deleting memory. Match acquisition and release exactly: new/delete, new[]/delete[], malloc/free and API-specific release operations are not interchangeable. The deleter must retain any pool or context needed during cleanup.</p><h3>Borrowing survives a move, not destruction</h3><p>borrowed refers to frame 7. Moving the owner does not move the Frame object itself, so the borrow remains usable while consumer owns it. After consumer.reset(), the borrow dangles. Do not run a dangling read as an output-prediction exercise; undefined behavior has no required output.</p><h3>Shared ownership and the control block</h3><p>Copying a shared_ptr shares a control block and increments its strong owner count. The managed object is destroyed when the last strong owner releases it. Weak observers can keep control-block bookkeeping alive after the object is destroyed. Never build a second independent shared_ptr from the same raw pointer; that creates separate ownership responsibilities and can cause double deletion.</p><h3>Lock weak observers once</h3><p>weak_ptr::lock() returns an owning shared_ptr if the object is still alive, otherwise an empty one. Use the result for the whole operation. Checking expired() and then attempting to use an old raw pointer leaves a race in concurrent code. In this single-threaded example, the temporary lease ends before second.reset().</p><h3>Cycles need an ownership decision</h3><p>If A owns B and B owns A through shared_ptr, losing external owners does not reduce either count to zero. The example makes the previous edge weak. A weak edge is correct only when that relationship is genuinely non-owning; replacing every shared_ptr with weak_ptr can destroy objects too early.</p>",
    "deep": "<h3>make_shared and aliasing</h3><p>make_shared constructs an object under shared ownership, commonly combining object and control-block allocation. A weak observer can prolong the allocation containing the control block even after object destruction; exact allocation strategy is implementation-dependent. An aliasing shared_ptr can store a subobject pointer while sharing the parent control block. get() and the managed object identity are therefore not always the same notion.</p><h3>Thread safety has boundaries</h3><p>Different shared_ptr instances sharing one control block can manage ownership concurrently, but that does not synchronize writes to the pointee. Concurrent access to the same shared_ptr variable needs suitable synchronization or an appropriate atomic facility. use_count() is a diagnostic snapshot, not a lock or proof that mutation is safe.</p><h3>Asynchronous camera work</h3><p>A CPU function returning does not prove a GPU consumer has completed. Retain the frame lease until the actual completion event permits reuse. A shared owner can preserve allocation lifetime while still failing to prevent premature overwrite or missing device synchronization. Lifetime, access ordering and buffer reuse are separate contracts.</p><h3>API design and failure</h3><p>Pass T& or T* for a non-owning access with a documented lifetime; accept unique_ptr by value when taking unique ownership; accept shared_ptr when retaining shared ownership is part of the interface. Do not add shared_ptr everywhere to hide unclear ownership. Cleanup should not throw. This browser example uses synthetic heap resources; the archive also includes native file-descriptor and synthetic frame-pool exercises. Real device completion requires the device API’s synchronization contract.</p><h3>Predict and modify</h3><p>Remove second=owner and adjust the demonstration to see when lock() becomes empty. Add another shared owner and predict destruction timing. Change the Node back edge to shared_ptr and observe missing destructor messages; then explicitly break that edge to release the cycle. Missing output alone is not a general leak detector—use appropriate tooling in a native build.</p><h3>A lease returns a slot, not a heap object</h3><p>Select the two-slot pool scenario. The lease has exclusive responsibility for returning one reservation, while shared ownership keeps the pool bookkeeping alive. Move assignment must return the destination’s old reservation before taking the new one. Only the acquisition function can construct a nonempty lease. This model is single-threaded; accessing busy flags concurrently requires synchronization. An asynchronous consumer must retain the lease until its actual completion event, not merely until submission returns.</p><h3>Native descriptor exercise</h3><p>The archive includes native/ownership/unique_fd.cpp, a POSIX pipe-based test. It verifies move transfer, release and closure with fcntl. It cannot run in this browser’s WASI compiler. The wrapper uses −1 as empty, so descriptor 0 is valid. Its destructor preserves errno and ignores close errors; applications needing close-error reporting require an explicit checked operation. This example does not retry close, avoiding the Linux descriptor-reuse hazard. It is a teaching wrapper, not a complete cross-platform I/O library.</p>",
    "quiz": {
      "q": "After moving a unique_ptr into consumer, when does its borrowed raw pointer become invalid in this program?",
      "options": [
        "When consumer.reset() destroys the Frame",
        "Immediately on std::move",
        "Never, because the address was copied"
      ],
      "answer": 0,
      "why": "The move transfers the owner without relocating the Frame. Reset destroys the Frame, ending the borrow’s valid lifetime."
    },
    "cards": [
      [
        "get versus release?",
        "get borrows; release relinquishes management and returns the pointer without cleanup."
      ],
      [
        "Does weak_ptr keep the object alive?",
        "No. lock() can temporarily obtain strong ownership if the object still exists."
      ],
      [
        "Does shared_ptr make a Frame thread-safe?",
        "No. Ownership bookkeeping and pointee synchronization are separate."
      ],
      [
        "Why do shared cycles leak?",
        "Strong references in the cycle keep each other’s counts nonzero."
      ],
      [
        "Is a frame owner enough for GPU reuse?",
        "No. The last device access must also have completed before overwrite or return to a capture queue."
      ]
    ],
    "prerequisites": [
      "ownership",
      "copy-move"
    ],
    "sources": [
      [
        "C++ working draft: smart-pointer requirements",
        "https://eel.is/c%2B%2Bdraft/mem"
      ],
      [
        "Microsoft C++ library: weak_ptr",
        "https://learn.microsoft.com/en-us/cpp/standard-library/weak-ptr-class?view=msvc-170"
      ]
    ]
  }
]);
