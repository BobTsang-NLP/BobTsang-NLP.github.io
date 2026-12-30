/**
 * Structured content for Bo Zeng's academic homepage.
 * To add a new publication or news item, simply prepend an entry below.
 */

window.SITE_DATA = {
  profile: {
    name: "Bo Zeng",
    role: "AI Researcher",
    affiliation: "Ant Group (Ant Afu)",
    email: "Bobtsang1995@gmail.com",
    scholarUrl: "https://scholar.google.com/citations?user=7SBxa1wAAAAJ&hl=en",
    githubUrl: "https://github.com/BobTsang-NLP",
    lastUpdated: "December 2026",
    metrics: [
      { value: "17", label: "Publications" },
      { value: "270+", label: "Citations" },
      { value: "6× 1st", label: "WMT 2025" },
      { value: "h-index 6", label: "Google Scholar" }
    ]
  },

  news: [
    {
      date: "2026.12",
      emoji: "🎉",
      text: "First-author paper <strong>Separating Recovery from Localization: Activation Patching in Multilingual Math Reasoning</strong> accepted to <strong>NAACL 2027</strong>! Also released our first-author VLM interpretability preprint <strong>Looked Up, Not Reconstructed</strong>."
    },
    {
      date: "2026.09",
      emoji: "🎉",
      text: "Three papers accepted to <strong>EMNLP 2026</strong>, including two first-author works: <strong>InertiaKV</strong> (Main) on decoding-time KV cache eviction and <strong>CulturalMenuBench</strong> (Findings), plus <strong>HalloMTBench</strong> (Main)."
    },
    {
      date: "2026.07",
      emoji: "🚀",
      text: "Joined <strong>Ant Group (Ant Afu)</strong> focusing on Agentic SFT &amp; RL; released <strong>LISA</strong> (Linear-Indexed Sparse Attention) on arXiv."
    },
    {
      date: "2026.05",
      emoji: "🎉",
      text: "Two papers accepted to <strong>ACL 2026</strong>: <strong>M²PO</strong> (Main) for fine-grained translation preference optimization and <strong>ProbeRAG</strong> (Findings) on latent probing for faithful RAG."
    },
    {
      date: "2026.04",
      emoji: "🎉",
      text: "<strong>CulturALL</strong> accepted to <strong>IJCNLP-AACL</strong> and <strong>NMGE</strong> accepted to <strong>IEEE ICASSP 2026</strong>."
    },
    {
      date: "2026.01",
      emoji: "💼",
      text: "Transitioned to <strong>Alibaba Cloud (ATH-MaaS)</strong> working on Tongyi Multilingual LLMs and <strong>Qwen-MT</strong>."
    },
    {
      date: "2025.09",
      emoji: "🏆",
      text: "Our <strong>Marco-MT</strong> system won <strong>6 First-Place</strong> finishes in the WMT 2025 constrained tracks, ranking <strong>#1 in En→Zh human evaluation</strong>."
    },
    {
      date: "2025.05",
      emoji: "🎉",
      text: "Two papers accepted to <strong>ACL 2025 Main</strong>: first-author <strong>Marco-Bench-MIF</strong> (30-language instruction-following benchmark) and <strong>Marco-o1 v2</strong>."
    },
    {
      date: "2024.12",
      emoji: "🚀",
      text: "Released <strong>Marco-LLM</strong> (co-first author) and <strong>Marco-o1</strong> open reasoning model, surpassing 200+ citations on Google Scholar."
    }
  ],

  publications: [
    {
      id: "separating-recovery-2027",
      year: 2027,
      title: "Separating Recovery from Localization: Activation Patching in Multilingual Math Reasoning",
      authors: ["Bo Zeng", "Liang Ding", "Yu Zhao", "Li Shen", "Xintong Wang"],
      venue: "NAACL 2027",
      venueDetail: "Proceedings of the 2027 Annual Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics (NAACL)",
      venueType: "conference",
      badge: "First Author",
      selected: true,
      figure: "assets/papers/fig-naacl2027.png",
      topics: ["efficiency", "reasoning", "multilingual"],
      tldr: "Controlled multilingual math experiments show that answer recovery through activation patching alone is insufficient evidence for locating the original failure.",
      links: {},
      bibtex: `@inproceedings{zeng2027separating,
  title={Separating Recovery from Localization: Activation Patching in Multilingual Math Reasoning},
  author={Zeng, Bo and Ding, Liang and Zhao, Yu and Shen, Li and Wang, Xintong},
  booktitle={Proceedings of the 2027 Annual Conference of the Nations of the Americas Chapter of the Association for Computational Linguistics (NAACL)},
  year={2027}
}`
    },
    {
      id: "looked-up-2026",
      year: 2026,
      title: "Looked Up, Not Reconstructed: Vision-Language Models Retrieve Each Box Coordinate at Its Own Decoding Steps",
      authors: ["Bo Zeng", "Chris Biemann", "Xintong Wang"],
      venue: "arXiv 2026",
      venueDetail: "arXiv preprint arXiv:2612.03683",
      venueType: "preprint",
      badge: "First Author",
      selected: true,
      figure: "assets/papers/fig-lookedup.png",
      topics: ["efficiency", "multimodal"],
      tldr: "Shows via mechanistic probing that VLMs dynamically look up each bounding-box coordinate from vision encoder keys/values at the exact step it is decoded, rather than reconstructing from internal coordinate grids.",
      links: {
        arxiv: "https://arxiv.org/abs/2612.03683"
      },
      bibtex: `@article{zeng2026lookedup,
  title={Looked Up, Not Reconstructed: Vision-Language Models Retrieve Each Box Coordinate at Its Own Decoding Steps},
  author={Zeng, Bo and Biemann, Chris and Wang, Xintong},
  journal={arXiv preprint arXiv:2612.03683},
  year={2026}
}`
    },
    {
      id: "inertiKV-2026",
      year: 2026,
      title: "What Matters for Aggressive Decoding-Time KV Eviction? Temporal Aggregation and Ranking Preservation",
      authors: ["Bo Zeng", "Yu Zhao", "Yefeng Liu", "Zhihong Lu", "Xuanfan Ni", "Xintong Wang"],
      venue: "EMNLP 2026",
      venueDetail: "Proceedings of the 2026 Conference on Empirical Methods in Natural Language Processing",
      venueType: "conference",
      badge: "First Author",
      selected: true,
      figure: "assets/papers/fig-inertiKV.png",
      topics: ["efficiency"],
      tldr: "Demonstrates that EMA temporal aggregation dominates aggressive decoding-time KV eviction; introduces InertiaKV, InertiaKV-Lazy (1.34–1.46× decode throughput), and Score-Free decoding.",
      links: {
        arxiv: "https://arxiv.org/abs/2609.03515",
        code: "https://github.com/BobTsang-NLP/InertiaKV"
      },
      bibtex: `@inproceedings{zeng2026inertiKV,
  title={What Matters for Aggressive Decoding-Time KV Eviction? Temporal Aggregation and Ranking Preservation},
  author={Zeng, Bo and Zhao, Yu and Liu, Yefeng and Lu, Zhihong and Ni, Xuanfan and Wang, Xintong},
  booktitle={Proceedings of the 2026 Conference on Empirical Methods in Natural Language Processing (EMNLP)},
  year={2026}
}`
    },
    {
      id: "culturalmenubench-2026",
      year: 2026,
      title: "CulturalMenuBench: Probing the Knowledge-Application Gap in Multimodal Culinary Reasoning",
      authors: ["Bo Zeng", "Linfeng Gao", "Peiqin Lin", "Yu Zhao", "Mingyan Zeng", "Yu Tong", "Xintong Wang", "Linlong Xu", "Longyue Wang", "Weihua Luo", "Qinggang Zhang", "Jinsong Su"],
      venue: "EMNLP 2026 Findings",
      venueDetail: "Findings of the Association for Computational Linguistics: EMNLP 2026",
      venueType: "conference",
      badge: "First Author",
      selected: true,
      figure: "assets/papers/fig-culturalmenu.png",
      topics: ["multimodal"],
      tldr: "Multimodal benchmark probing whether LMMs possess grounded procedural and cultural culinary understanding beyond surface visual matching.",
      links: {
        paper: "https://aclanthology.org/2026.findings-emnlp.1875/",
        arxiv: "https://arxiv.org/abs/2609.03526",
        code: "https://github.com/BobTsang-NLP/CulturalMenuBench"
      },
      bibtex: `@inproceedings{zeng2026culturalmenubench,
  title={CulturalMenuBench: Probing the Knowledge-Application Gap in Multimodal Culinary Reasoning},
  author={Zeng, Bo and Gao, Linfeng and Lin, Peiqin and Zhao, Yu and Zeng, Mingyan and Tong, Yu and Wang, Xintong and Xu, Linlong and Wang, Longyue and Luo, Weihua and Zhang, Qinggang and Su, Jinsong},
  booktitle={Findings of the Association for Computational Linguistics: EMNLP 2026},
  year={2026}
}`
    },
    {
      id: "hallomtbench-2026",
      year: 2026,
      title: "HalloMTBench: A Large-Scale Human-Verified Benchmark for Diagnosing Hallucination Triggers in LLM Translation",
      authors: ["Shaowei Zhang", "Heng Liu", "Xinwei Wu", "Hao Wang", "Yangyang Liu", "Xiaohu Zhao", "Jie Peng", "Tao Shen", "Jian Zhou", "Bo Zeng", "et al."],
      venue: "EMNLP 2026",
      venueDetail: "Proceedings of the 2026 Conference on Empirical Methods in Natural Language Processing",
      venueType: "conference",
      selected: false,
      topics: ["multilingual", "multimodal"],
      links: {
        arxiv: "https://arxiv.org/abs/2510.24073"
      },
      bibtex: `@inproceedings{zhang2026hallomtbench,
  title={HalloMTBench: A Large-Scale Human-Verified Benchmark for Diagnosing Hallucination Triggers in LLM Translation},
  author={Zhang, Shaowei and Liu, Heng and Wu, Xinwei and Wang, Hao and Liu, Yangyang and Zhao, Xiaohu and Peng, Jie and Shen, Tao and Zhou, Jian and Zeng, Bo and others},
  booktitle={Proceedings of the 2026 Conference on Empirical Methods in Natural Language Processing (EMNLP)},
  year={2026}
}`
    },
    {
      id: "m2po-2026",
      year: 2026,
      title: "M²PO: Multi-Perspective Multi-Pair Preference Optimization for Machine Translation",
      authors: ["Hao Wang", "Linlong Xu", "Heng Liu", "Yangyang Liu", "Xiaohu Zhao", "Bo Zeng", "Liangying Shao", "Yuxuan Dong", "Xinwei Wu", "et al."],
      venue: "ACL 2026",
      venueDetail: "Proceedings of the 64th Annual Meeting of the Association for Computational Linguistics",
      venueType: "conference",
      selected: false,
      topics: ["multilingual", "reasoning"],
      tldr: "Fine-grained multi-perspective, multi-pair preference optimization mitigating fluency bias and partial hallucinations in LLM machine translation.",
      links: {
        arxiv: "https://arxiv.org/abs/2510.13434"
      },
      bibtex: `@inproceedings{wang2026m2po,
  title={M2PO: Multi-Perspective Multi-Pair Preference Optimization for Machine Translation},
  author={Wang, Hao and Xu, Linlong and Liu, Heng and Liu, Yangyang and Zhao, Xiaohu and Zeng, Bo and Shao, Liangying and Dong, Yuxuan and Wu, Xinwei and others},
  booktitle={Proceedings of the 64th Annual Meeting of the Association for Computational Linguistics (ACL)},
  year={2026}
}`
    },
    {
      id: "proberag-2026",
      year: 2026,
      title: "Beyond Black-Box Interventions: Latent Probing for Faithful Retrieval-Augmented Generation",
      authors: ["Linfeng Gao", "Qinggang Zhang", "Baolong Bi", "Bo Zeng", "Zhe Yuan", "Zhi Chen", "Zhen Wei", "Sinuo Liu", "Linlong Xu", "Longyue Wang", "et al."],
      venue: "ACL 2026 Findings",
      venueDetail: "Findings of the Association for Computational Linguistics: ACL 2026, pp. 29981–30000",
      venueType: "conference",
      selected: false,
      topics: ["efficiency", "reasoning"],
      links: {
        arxiv: "https://arxiv.org/abs/2510.12460"
      },
      bibtex: `@inproceedings{gao2026proberag,
  title={Beyond Black-Box Interventions: Latent Probing for Faithful Retrieval-Augmented Generation},
  author={Gao, Linfeng and Zhang, Qinggang and Bi, Baolong and Zeng, Bo and Yuan, Zhe and Chen, Zhi and Wei, Zhen and Liu, Sinuo and Xu, Linlong and Wang, Longyue and others},
  booktitle={Findings of the Association for Computational Linguistics: ACL 2026},
  pages={29981--30000},
  year={2026}
}`
    },
    {
      id: "culturall-2026",
      year: 2026,
      title: "CulturALL: Benchmarking Multilingual and Multicultural Competence of LLMs on Grounded Tasks",
      authors: ["Peiqin Lin", "Chenyang Lyu", "Wenjiang Luo", "Hao Ye", "Md Mahadi Hossain", "Chunxiao Ma", "Shaoxiong Ji", "Younes Samih", "Bo Zeng", "et al."],
      venue: "IJCNLP-AACL",
      venueDetail: "Proceedings of the 15th International Joint Conference on Natural Language Processing",
      venueType: "conference",
      selected: false,
      topics: ["multilingual", "multimodal"],
      links: {
        arxiv: "https://arxiv.org/abs/2604.19262"
      },
      bibtex: `@inproceedings{lin2026culturall,
  title={CulturALL: Benchmarking Multilingual and Multicultural Competence of LLMs on Grounded Tasks},
  author={Lin, Peiqin and Lyu, Chenyang and Luo, Wenjiang and Ye, Hao and Hossain, Md Mahadi and Ma, Chunxiao and Ji, Shaoxiong and Samih, Younes and Zeng, Bo and others},
  booktitle={Proceedings of the 15th International Joint Conference on Natural Language Processing},
  year={2026}
}`
    },
    {
      id: "nmge-2026",
      year: 2026,
      title: "NMGE: Nested Multi-Granularity Expert Groups for Complexity-Aware Routing in Multilingual Translation",
      authors: ["Liangying Shao", "Yangyang Liu", "Heng Liu", "Xiaohu Zhao", "Hao Wang", "Bo Zeng", "Linlong Xu", "Longyue Wang", "Weihua Luo", "Kaifu Zhang"],
      venue: "ICASSP 2026",
      venueDetail: "IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP 2026)",
      venueType: "conference",
      selected: false,
      topics: ["multilingual", "efficiency"],
      links: {
        paper: "https://scholar.google.com/scholar?q=NMGE+Nested+Multi-Granularity+Expert+Groups+for+Complexity-Aware+Routing"
      },
      bibtex: `@inproceedings{shao2026nmge,
  title={NMGE: Nested Multi-Granularity Expert Groups for Complexity-Aware Routing in Multilingual Translation},
  author={Shao, Liangying and Liu, Yangyang and Liu, Heng and Zhao, Xiaohu and Wang, Hao and Zeng, Bo and Xu, Linlong and Wang, Longyue and Luo, Weihua and Zhang, Kaifu},
  booktitle={IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP)},
  year={2026}
}`
    },
    {
      id: "lisa-2026",
      year: 2026,
      title: "LISA: Linear-Indexed Sparse Attention for Efficient Long-Context Reasoning",
      authors: ["Yu Zhao", "Zhe Zhang", "Feng Jiang", "Bo Zeng", "Xintong Wang", "Chang Liu", "Shiguang Shan", "Yali Du", "Yefeng Liu"],
      venue: "arXiv 2026",
      venueDetail: "arXiv preprint arXiv:2607.19358",
      venueType: "preprint",
      selected: false,
      topics: ["efficiency", "reasoning"],
      links: {
        arxiv: "https://arxiv.org/abs/2607.19358"
      },
      bibtex: `@article{zhao2026lisa,
  title={LISA: Linear-Indexed Sparse Attention for Efficient Long-Context Reasoning},
  author={Zhao, Yu and Zhang, Zhe and Jiang, Feng and Zeng, Bo and Wang, Xintong and Liu, Chang and Shan, Shiguang and Du, Yali and Liu, Yefeng},
  journal={arXiv preprint arXiv:2607.19358},
  year={2026}
}`
    },
    {
      id: "depo-2026",
      year: 2026,
      title: "Difficulty-Estimated Policy Optimization",
      authors: ["Yu Zhao", "Feng Jiang", "Tianyu Liu", "Bo Zeng", "Xintong Wang", "Jian Teng", "Yefeng Liu", "Yali Du"],
      venue: "arXiv 2026",
      venueDetail: "arXiv preprint arXiv:2602.06375",
      venueType: "preprint",
      selected: false,
      topics: ["reasoning"],
      links: {
        arxiv: "https://arxiv.org/abs/2602.06375"
      },
      bibtex: `@article{zhao2026depo,
  title={Difficulty-Estimated Policy Optimization},
  author={Zhao, Yu and Jiang, Feng and Liu, Tianyu and Zeng, Bo and Wang, Xintong and Teng, Jian and Liu, Yefeng and Du, Yali},
  journal={arXiv preprint arXiv:2602.06375},
  year={2026}
}`
    },
    {
      id: "marco-bench-mif-2025",
      year: 2025,
      title: "Marco-Bench-MIF: On Multilingual Instruction-Following Capability of Large Language Models",
      authors: ["Bo Zeng", "Chenyang Lyu", "Sinuo Liu", "Mingyan Zeng", "Minghao Wu", "Xuanfan Ni", "Tianqi Shi", "Yu Zhao", "Yefeng Liu", "Chenyu Zhu", "Ruizhe Li", "Jiahui Geng", "Qing Li", "Yu Tong", "Longyue Wang", "Weihua Luo", "Kaifu Zhang"],
      venue: "ACL 2025 Main",
      venueDetail: "Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Long Papers)",
      venueType: "conference",
      badge: "First Author",
      selected: true,
      figure: "assets/papers/fig-mif.png",
      topics: ["multilingual", "multimodal"],
      tldr: "Deeply localized multilingual instruction-following benchmark spanning 30 languages via Lexical, Topical, and Pragmatic adaptation, revealing 25–35% cross-lingual gaps.",
      links: {
        paper: "https://aclanthology.org/2025.acl-long.1172/",
        arxiv: "https://arxiv.org/abs/2507.11882",
        code: "https://github.com/AIDC-AI/Marco-Bench-MIF"
      },
      bibtex: `@inproceedings{zeng2025marcobenchmif,
  title={Marco-Bench-MIF: On Multilingual Instruction-Following Capability of Large Language Models},
  author={Zeng, Bo and Lyu, Chenyang and Liu, Sinuo and Zeng, Mingyan and Wu, Minghao and Ni, Xuanfan and Shi, Tianqi and Zhao, Yu and Liu, Yefeng and Zhu, Chenyu and others},
  booktitle={Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers)},
  year={2025}
}`
    },
    {
      id: "marco-o1-v2-2025",
      year: 2025,
      title: "Marco-o1 v2: Towards Widening the Distillation Bottleneck for Reasoning Models",
      authors: ["Huifeng Yin", "Yu Zhao", "Minghao Wu", "Xuanfan Ni", "Bo Zeng", "Hao Wang", "Tianqi Shi", "Liangying Shao", "Chenyang Lyu", "et al."],
      venue: "ACL 2025 Main",
      venueDetail: "Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Long Papers)",
      venueType: "conference",
      selected: true,
      topics: ["reasoning"],
      tldr: "Addresses 'Formalistic Thinking' in reasoning distillation with MCTS backtracking trajectories and mixed long/short CoT training.",
      links: {
        paper: "https://aclanthology.org/2025.acl-long.1145/",
        arxiv: "https://arxiv.org/abs/2503.01461",
        code: "https://github.com/ATH-MaaS/Marco-o1"
      },
      bibtex: `@inproceedings{yin2025marcoo1v2,
  title={Marco-o1 v2: Towards Widening the Distillation Bottleneck for Reasoning Models},
  author={Yin, Huifeng and Zhao, Yu and Wu, Minghao and Ni, Xuanfan and Zeng, Bo and Wang, Hao and Shi, Tianqi and Shao, Liangying and Lyu, Chenyang and others},
  booktitle={Proceedings of the 63rd Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers)},
  year={2025}
}`
    },
    {
      id: "marco-wmt-2025",
      year: 2025,
      title: "Marco Large Translation Model at WMT2025: Transforming Translation Capability in LLMs via Quality-Aware Training and Decoding",
      authors: ["Hao Wang", "Linlong Xu", "Heng Liu", "Yangyang Liu", "Xiaohu Zhao", "Bo Zeng", "Longyue Wang", "Weihua Luo", "Kaifu Zhang"],
      venue: "WMT 2025",
      venueDetail: "Proceedings of the Tenth Conference on Machine Translation, pp. 587–593",
      venueType: "conference",
      badge: "6× 1st Place",
      selected: true,
      topics: ["multilingual"],
      tldr: "Quality-aware SFT/RL and hybrid alignment + MBR decoding powering Marco-MT-Algharb to 6 first-place constrained finishes and #1 En→Zh human evaluation.",
      links: {
        paper: "https://aclanthology.org/2025.wmt-1.33/",
        code: "https://github.com/ATH-MaaS/Marco-MT"
      },
      bibtex: `@inproceedings{wang2025marcowmt,
  title={Marco Large Translation Model at WMT2025: Transforming Translation Capability in LLMs via Quality-Aware Training and Decoding},
  author={Wang, Hao and Xu, Linlong and Liu, Heng and Liu, Yangyang and Zhao, Xiaohu and Zeng, Bo and Wang, Longyue and Luo, Weihua and Zhang, Kaifu},
  booktitle={Proceedings of the Tenth Conference on Machine Translation (WMT)},
  pages={587--593},
  year={2025}
}`
    },
    {
      id: "marco-llm-2024",
      year: 2024,
      title: "Marco-LLM: Bridging Languages via Massive Multilingual Training for Cross-Lingual Enhancement",
      authors: ["L. Ming*", "Bo Zeng*", "Chenyang Lyu", "Tianqi Shi", "Yu Zhao", "X. Yang", "Yefeng Liu", "Y. Wang", "Linlong Xu", "et al."],
      venue: "Technical Report",
      venueDetail: "arXiv preprint arXiv:2412.04003",
      venueType: "preprint",
      badge: "Co-First Author",
      selected: true,
      topics: ["multilingual"],
      tldr: "Massive multilingual continual pre-training and region-aware alignment bridging high- and low-resource language performance.",
      links: {
        arxiv: "https://arxiv.org/abs/2412.04003",
        code: "https://github.com/ATH-MaaS/Marco-LLM"
      },
      bibtex: `@article{ming2024marcollm,
  title={Marco-LLM: Bridging Languages via Massive Multilingual Training for Cross-Lingual Enhancement},
  author={Ming, L. and Zeng, Bo and Lyu, Chenyang and Shi, Tianqi and Zhao, Yu and Yang, X. and Liu, Yefeng and Wang, Y. and Xu, Linlong and others},
  journal={arXiv preprint arXiv:2412.04003},
  year={2024}
}`
    },
    {
      id: "marco-o1-2024",
      year: 2024,
      title: "Marco-o1: Towards Open Reasoning Models for Open-Ended Solutions",
      authors: ["Yu Zhao", "Huifeng Yin", "Bo Zeng", "Hao Wang", "Tianqi Shi", "Chenyang Lyu", "Longyue Wang", "Weihua Luo", "Kaifu Zhang"],
      venue: "Technical Report",
      venueDetail: "arXiv preprint arXiv:2411.14405",
      venueType: "preprint",
      badge: "200+ Citations",
      selected: true,
      figure: "assets/papers/fig-marco-o1.png",
      topics: ["reasoning"],
      tldr: "Open reasoning model extending CoT fine-tuning, MCTS search, and reflection beyond deterministic math/code into open-ended problem solving.",
      links: {
        arxiv: "https://arxiv.org/abs/2411.14405",
        code: "https://github.com/ATH-MaaS/Marco-o1"
      },
      bibtex: `@article{zhao2024marcoo1,
  title={Marco-o1: Towards Open Reasoning Models for Open-Ended Solutions},
  author={Zhao, Yu and Yin, Huifeng and Zeng, Bo and Wang, Hao and Shi, Tianqi and Lyu, Chenyang and Wang, Longyue and Luo, Weihua and Zhang, Kaifu},
  journal={arXiv preprint arXiv:2411.14405},
  year={2024}
}`
    },
    {
      id: "nlpcc-2023",
      year: 2023,
      title: "Auto-scaling Distribution Fitting Network for User Feedback Prediction",
      authors: ["Yuanyuan Cui", "Yanggang Lin", "Bangyu Wu", "Hao Chen", "Bo Zeng", "Xianchang Luo"],
      venue: "NLPCC 2023",
      venueDetail: "CCF International Conference on Natural Language Processing and Chinese Computing (LNCS 14469)",
      venueType: "conference",
      selected: false,
      topics: ["reasoning"],
      links: {
        paper: "https://doi.org/10.1007/978-3-031-44699-3_32"
      },
      bibtex: `@inproceedings{cui2023autoscaling,
  title={Auto-scaling Distribution Fitting Network for User Feedback Prediction},
  author={Cui, Yuanyuan and Lin, Yanggang and Wu, Bangyu and Chen, Hao and Zeng, Bo and Luo, Xianchang},
  booktitle={Natural Language Processing and Chinese Computing (NLPCC)},
  series={LNCS},
  volume={14469},
  year={2023}
}`
    }
  ],

  experience: [
    {
      org: "Ant Group (Ant Afu)",
      role: "AI Researcher",
      focus: "Agentic SFT & Reinforcement Learning",
      period: "2026.07 – Present"
    },
    {
      org: "Alibaba Cloud (ATH-MaaS)",
      role: "Algorithm Engineer",
      focus: "Tongyi Multilingual LLMs & Qwen-MT",
      period: "2026.01 – 2026.07"
    },
    {
      org: "Alibaba International Digital Commerce (AIDC)",
      role: "Algorithm Engineer",
      focus: "Marco-LLM, Marco-o1 & Marco-MT (WMT25 6× 1st)",
      period: "2024.06 – 2025.12"
    },
    {
      org: "NetEase (Yidun)",
      role: "Senior NLP Algorithm Engineer",
      focus: "AIGC Content Safety, RAG & Model Compression",
      period: "2022.06 – 2024.05"
    }
  ],

  internships: [
    {
      org: "Tencent",
      role: "NLP Algorithm Intern",
      focus: "CSIG Ethereal Audio Lab & CDG WeSure",
      period: "2021.06 – 2022.07"
    },
    {
      org: "vivo AI Research",
      role: "NLP Research Intern",
      focus: "Hierarchical Text Classification & Robustness",
      period: "2020.08 – 2022.06"
    }
  ],

  education: [
    {
      school: "Beijing University of Posts and Telecommunications (BUPT)",
      degree: "M.Eng. in Electronic and Communication Engineering",
      period: "2019.09 – 2022.06"
    },
    {
      school: "Nanjing University of Posts and Telecommunications (NJUPT)",
      degree: "B.Eng. in Information Engineering",
      period: "2013.09 – 2017.06"
    }
  ],

  service: [
    {
      role: "Conference Reviewer",
      period: "2025 – Present",
      venues: ["ACL", "EMNLP", "NAACL", "COLING", "CVPR"],
      note: "Serving as a regular peer reviewer since ACL 2025."
    }
  ],

  projects: [
    {
      name: "InertiaKV",
      tag: "EMNLP 2026",
      url: "https://github.com/BobTsang-NLP/InertiaKV",
      description: "Decoding-time KV cache compression framework built on EMA temporal aggregation, periodic-refresh InertiaKV-Lazy, and Score-Free decoding."
    },
    {
      name: "CulturalMenuBench",
      tag: "EMNLP 2026 Findings",
      url: "https://github.com/BobTsang-NLP/CulturalMenuBench",
      description: "Multimodal culinary reasoning benchmark probing cultural knowledge and procedural grounding across global cuisines and languages."
    },
    {
      name: "Marco-o1",
      tag: "200+ Citations",
      url: "https://github.com/ATH-MaaS/Marco-o1",
      description: "Open reasoning LLM integrating chain-of-thought fine-tuning, MCTS search, and reflection for open-ended reasoning tasks."
    },
    {
      name: "Marco-LLM & Marco-MT",
      tag: "WMT25 6× 1st",
      url: "https://github.com/ATH-MaaS/Marco-LLM",
      description: "Multilingual foundation and production-scale translation models featuring region-aware alignment and quality-aware decoding."
    }
  ],

  honors: [
    {
      year: "2025",
      title: "WMT 2025 General Machine Translation Shared Task — 6× First Place",
      detail: "6 first-place finishes across constrained tracks; ranked #1 in English→Chinese official human evaluation."
    },
    {
      year: "2025",
      title: "Top 1 (7B Tier) on Regional Multilingual LLM Leaderboards",
      detail: "Ranked #1 among 7B models across the Open Arabic LLM Leaderboard, La Leaderboard, and SEA Leaderboard."
    }
  ],

  pets: [
    { name: "Biubiu", src: "assets/pets/pet-1.jpg", alt: "Biubiu, a white cat wearing a red knit scarf" },
    { name: "Bonbon", src: "assets/pets/pet-5.jpg", alt: "Bonbon, a blue-eyed Siamese cat" },
    { name: "Bubu", src: "assets/pets/pet-4.jpg", alt: "Bubu, a silver tabby cat wearing a red scarf" },
    { name: "Boss", src: "assets/pets/pet-6.jpg", alt: "Boss, a tabby-and-white cat lounging by the window" },
    { name: "Trey", src: "assets/pets/pet-2.jpg", alt: "Trey, a tabby-and-white cat with airplane ears" },
    { name: "BBQ", src: "assets/pets/pet-7.jpg?v=2", alt: "BBQ, a golden British Shorthair cat peeking out of a wooden cat house" },
    { name: "Rice Ball", src: "assets/pets/pet-3.jpg?v=2", alt: "Rice Ball, a smiling corgi under pink cherry blossoms" }
  ]
};
