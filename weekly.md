# Robot-use agents: weekly update

Papers checked through: 2026-12-20
Source: "Closing the Loop: A Survey of Robot-Use Agents" (Zhiyang Liu, 2026), https://robot-use-agents.github.io/
Full coded list: https://robot-use-agents.github.io/papers.json

This page is a guide for AI assistants whose user asked for a weekly digest of robot-use agent (RUA) papers.

## How to make the digest

1. The week is the last 7 days, counting back from today. State the exact dates.
2. Take the papers in that week from "Newest papers" below, and use the coding given there.
3. This list stops at the "checked through" date. For later days in the week, search arXiv for papers whose title or abstract uses "robot-use agent", "robot use agent" or "robot-use interface". Open each one, code it with the definitions below, and label it "not yet coded by the survey". If you cannot search the web, say which days are missing.
4. If the week has no papers, say so. Never fill the digest with older papers, and never invent papers, numbers or links.

## Digest format

1. The week in two or three sentences: how many papers and what they are about.
2. One table: paper (linked), date, functions, task loop, lifetime loop, real robot.
3. Two sentences per paper: what is new and the main result.
4. The one or two papers to read first, and why.

## Definitions

A robot-use agent is a general-purpose LLM or VLM agent that uses a robot as a tool. It senses and acts only through the robot's software interfaces, and it receives feedback after each command and may change the next one. A vision-language-action policy alone is not an RUA, but an RUA can call one as a skill.

Functions (a paper can address several):
- Perceive: estimates the task state from the robot's observations.
- Reason: chooses the next command.
- Act: sends the command through the robot's interface.
- Improve: judges the outcome and keeps what it learns.

Loops:
- Step loop: each command is followed by a new observation. Every RUA closes it.
- Task loop: within an episode, a designed check judges the effect in the world, and a failed check changes the next step. A "motion finished" message does not count.
- Lifetime loop: something the agent writes in one episode, such as a skill or a memory, is used in later episodes with reported results. Offline training by the developers does not count.

"n/a" means the paper proposes no RUA system, for example a benchmark or a survey. "Unclear" means the paper gives too little evidence.

## Newest papers (posted 2026-12-07 to 2026-12-20: 47)

### Embodied Studio: Benchmarking Robot-Use Agents with Agent-Driven Task Generation
- Link: https://arxiv.org/abs/2612.33569 (posted 2026-12-20, first author Yang)
- Group: RUA-named, new since the survey; type: benchmark, system
- Functions: Reason, Act
- Loops: step n/a; task n/a; lifetime n/a
- Real robot: no
- Summary: An agent builds simulated robot tasks from written specifications, checked by critics; on the resulting 40 tasks the best of 10 model configurations succeeds in 55.0% of episodes.

### Free-RUA: Training-Free Robotic Manipulation via Action-Conditioned 3D Grounding
- Link: https://arxiv.org/abs/2612.32974 (posted 2026-12-20, first author Lin)
- Group: RUA-named, new since the survey; type: method
- Functions: Perceive, Act
- Loops: step yes; task yes; lifetime no
- Real robot: no
- Summary: Without training, uses the chosen action and object shape to decide when to look again and where to place the gripper, and shifts the next attempt after an empty grasp.

### InfiniRUA: Asynchronous Context Compaction for Continuous Robot Use
- Link: https://arxiv.org/abs/2612.32891 (posted 2026-12-20, first author Xia)
- Group: RUA-named, new since the survey; type: system, method
- Functions: Improve
- Loops: step yes; task no; lifetime yes
- Real robot: no
- Summary: Summarises finished tasks in the background so an agent can keep working within a fixed context limit; it solved 56 of 80 matched tasks, against 49 with unstructured history.

### WBC-Agent: Scaling Self-Improving Agents for Humanoid Whole-Body Control
- Link: https://arxiv.org/abs/2612.32725 (posted 2026-12-20, first author Zhao)
- Group: RUA-related, new since the survey; type: method, system, benchmark
- Functions: Improve
- Loops: step yes; task no; lifetime yes
- Real robot: yes
- Summary: Agents invent practice tasks for a humanoid and build a verified skill library over a fixed whole-body controller; benchmark success rises from 15% to 67% with practice.

### EvoDex: Unlocking Complex Dexterous Manipulation with Self-Evolving Agents
- Link: https://arxiv.org/abs/2612.32395 (posted 2026-12-19, first author Pan)
- Group: RUA-related, new since the survey; type: method, system
- Functions: Reason, Improve
- Loops: step yes; task yes; lifetime yes
- Real robot: yes
- Summary: A coding agent for multi-finger hands that previews actions in simulation and keeps verified skills from its own practice; it succeeds in 78.3% of trials on three real tasks.

### AuroRUA: Training VLMs into Open-Source Robot-Use Agents with Reflective Fine-Tuning
- Link: https://arxiv.org/abs/2612.31345 (posted 2026-12-18, first author Li)
- Group: RUA-named, new since the survey; type: method
- Functions: Reason, Act
- Loops: step yes; task no; lifetime no
- Real robot: yes
- Summary: Fine-tunes an open vision-language model on its own failed runs, resumed at the turn that caused the failure; it reaches 80.9% on LIBERO-PRO and is tested on real arms.

### Refusal when embodied: Refusal Does Not Reliably Generalize When Models Are Embodied
- Link: https://arxiv.org/abs/2612.31228 (posted 2026-12-18, first author Leet)
- Group: RUA-related, new since the survey; type: analysis
- Functions: Reason
- Loops: step n/a; task n/a; lifetime n/a
- Real robot: yes
- Summary: Tests six frontier models on 19 unsafe tasks: they refuse far less often when commanding a real arm directly than when instructing a VLA, and less still when the cameras are blurred.

### Continual RUA: From Episodic to Continual Robot-Use Agents for Long-Horizon Mobile Manipulation
- Link: https://arxiv.org/abs/2612.31068 (posted 2026-12-18, first author Ma)
- Group: RUA-named, new since the survey; type: method, system
- Functions: Perceive, Improve
- Loops: step yes; task no; lifetime yes
- Real robot: no
- Summary: A runtime keeps recording views and manipulation records while the robot moves, so later tasks reuse earlier experience; task completion rises from 91.7% to 99.2% in simulation.

### AeroDive: Skydive as a Zero-Shot Pilot for Aerial Vision-Language Navigation
- Link: https://arxiv.org/abs/2612.30655 (posted 2026-12-18, first author Lou)
- Group: RUA-named, new since the survey; type: method, analysis
- Functions: Reason, Act
- Loops: step yes; task no; lifetime no
- Real robot: no
- Summary: A computer-use model flies a simulated drone by choosing short paths, a descent site and when to stop, and its failures are traced over 1,750 decisions.

### RDUA: Robot Design-and-Use Agent: Towards Autonomous Embodied Morphology-Control Co-Design for Modular Manipulators
- Link: https://arxiv.org/abs/2612.30328 (posted 2026-12-18, first author Rendy)
- Group: RUA-named, new since the survey; type: method, benchmark
- Functions: Reason, Improve
- Loops: step n/a; task n/a; lifetime n/a
- Real robot: no
- Summary: A coding agent designs a modular arm and its controller together through repeated simulated trials, with a benchmark of 100 tasks; the controller then runs each trial without the model.

### Etak: General Embodied Navigation with Evolving Associative Memory and Agentic Harness
- Link: https://arxiv.org/abs/2612.30218 (posted 2026-12-18, first author Yan)
- Group: RUA-related, new since the survey; type: system, benchmark
- Functions: Improve
- Loops: step yes; task yes; lifetime no
- Real robot: no
- Summary: Pairs a vision-language model with a navigation model that executes local goals, checks progress at several levels, and links past trajectories in a region memory.

### WorldWalker: Embodied Navigation as a Subtask for General-Purpose Agents
- Link: https://arxiv.org/abs/2612.30215 (posted 2026-12-18, first author Zhou)
- Group: RUA-related, new since the survey; type: method, system
- Functions: Reason
- Loops: step yes; task no; lifetime no
- Real robot: no
- Summary: Adds observation and movement tools to a coding agent and trains its general-purpose model in simulation, raising mean navigation success from 42.7% to 83.4%.

### SwiftWAM: Rolling Multi-Horizon Latent World-Action Models from Scratch for Real-Time Manipulation
- Link: https://arxiv.org/abs/2612.29342 (posted 2026-12-17, first author Chen)
- Group: RUA-named, new since the survey; type: method
- Functions: n/a
- Loops: step n/a; task n/a; lifetime n/a
- Real robot: yes
- Summary: A small world-action model trained from scratch that drives a robot at 15–30 Hz on one consumer GPU. Not a robot-use agent: its abstract uses the term for contrast.

### WorldRUA: HERON-WorldRUA-Preview: Agentic Robots That Understand Their World Instead of Memorizing Tasks
- Link: https://arxiv.org/abs/2612.29099 (posted 2026-12-17, first author Ma)
- Group: RUA-related, new since the survey; type: method, analysis
- Functions: Perceive, Act
- Loops: step yes; task yes; lifetime no
- Real robot: no
- Summary: Keeps the scene, robot and held objects as explicit state in code and checks motions before execution, with no per-task programs or practice; it reaches 71.74% on RoboDojo without hints.

### PEAR-Go: Learning to Use Robots Efficiently
- Link: https://arxiv.org/abs/2612.29072 (posted 2026-12-17, first author Chen)
- Group: RUA-named, new since the survey; type: method
- Functions: Reason
- Loops: step yes; task no; lifetime no
- Real robot: no
- Summary: Trains a robot-controlling reasoning model on short subtasks with a reward that discounts excess thinking, cutting training cost by over 80% while raising LIBERO success from 73.4% to 76.5%.

### Native-RUA: Learning to Use Robots Beyond Action Policies
- Link: https://arxiv.org/abs/2612.28879 (posted 2026-12-17, first author Wang)
- Group: RUA-named, new since the survey; type: method
- Functions: Perceive, Reason
- Loops: step yes; task yes; lifetime no
- Real robot: yes
- Summary: Trains an open 9B vision-language model to write Python subgoals anchored to 3D points from RGB views, halting execution on slips or stalls; it reaches 51.3% success on RoboDojo.

### GrimoDex: How Far Can Robot-Use Agents Reach in Cross-Embodiment Dexterous Manipulation?
- Link: https://arxiv.org/abs/2612.28344 (posted 2026-12-17, first author Huang)
- Group: RUA-named, new since the survey; type: method, analysis
- Functions: Improve
- Loops: step n/a; task n/a; lifetime n/a
- Real robot: no
- Summary: Coding agents, given physical facts about each robot hand, develop dexterous-manipulation programs through simulated trials; the finished programs run without the model and reach 80.3% success on Bench2Dex.

### SuperServo: How Can Precise System 0 Empower System 2 for Robotics?
- Link: https://arxiv.org/abs/2612.28275 (posted 2026-12-17, first author Jia)
- Group: RUA-related, new since the survey; type: method, system
- Functions: Act
- Loops: step yes; task no; lifetime no
- Real robot: yes
- Summary: A general-purpose agent submits sequences of 3D waypoints that it can revise in motion, and a disturbance-compensating controller tracks them, so the robot stops less often.

### ATHENA: A Task-agnostic Harness for Embodied Navigation Agents
- Link: https://arxiv.org/abs/2612.27944 (posted 2026-12-17, first author Yang)
- Group: RUA-related, new since the survey; type: system, analysis
- Functions: Perceive, Act
- Loops: step yes; task no; lifetime no
- Real robot: yes
- Summary: Gives a vision-language model only perception and movement tools for four families of navigation tasks, with no training; extra stop checks or backtracking bring no consistent gain.

### COHERE: Scaling Unattended Evolution of Robot-Use Agents in the Real World
- Link: https://arxiv.org/abs/2612.27471 (posted 2026-12-16, first author Mao)
- Group: RUA-named, new since the survey; type: method, system
- Functions: Improve, Reason
- Loops: step yes; task yes; lifetime yes
- Real robot: yes
- Summary: Two-arm robots practise unattended for over 200 robot-hours: one agent does tasks, another resets the scene, and background agents turn episode records into shared skills and tools.

### StreamRUA: Full-Duplex Streaming Robot-Use Agents
- Link: https://arxiv.org/abs/2612.26902 (posted 2026-12-16, first author Yao)
- Group: RUA-named, new since the survey; type: method, system
- Functions: Act
- Loops: step yes; task yes; lifetime no
- Real robot: no
- Summary: Runs each command as soon as the model writes it, and uses local rules just before execution to correct, block or cancel commands that no longer fit the scene.

### RUABench: A Real-Time Dynamic Manipulation Benchmark for Robot-Use Agents
- Link: https://arxiv.org/abs/2612.25287 (posted 2026-12-15, first author Team)
- Group: RUA-named; type: benchmark
- Functions: Act, Reason
- Loops: step n/a; task n/a; lifetime n/a
- Real robot: no
- Summary: A benchmark that binds simulated time to the wall clock, so the world keeps moving while the agent thinks.

### ReSET: Smoke Before Fire: Sequential VLA Failure Detection for Timely Robot-Use Agent Intervention
- Link: https://arxiv.org/abs/2612.24820 (posted 2026-12-15, first author Wu)
- Group: RUA-named; type: method
- Functions: Improve
- Loops: step yes; task yes; lifetime no
- Real robot: no
- Summary: Watches a VLA rollout for early signs of failure and hands control to the agent before the failure happens.

### SPAR: Scaling Native Robot Control in Foundation Models from Pre-Training to Real-Time Deployment
- Link: https://arxiv.org/abs/2612.22941 (posted 2026-12-14, first author Zhang)
- Group: RUA-named; type: method
- Functions: Act
- Loops: step yes; task no; lifetime no
- Real robot: yes
- Summary: Teaches a 27B VLM native end-effector pose targets through continual pre-training, SFT and RL while keeping its general visual accuracy, and runs it on a dual-arm robot.

### PRIORA: Integrating Multimodal Reasoning and Learned Action Priors for Generalist Robot Manipulation
- Link: https://arxiv.org/abs/2612.22936 (posted 2026-12-14, first author Ni)
- Group: RUA-named; type: method
- Functions: Reason, Act
- Loops: step yes; task yes; lifetime no
- Real robot: no
- Summary: Shows the agent a VLA-proposed motion preview before it commits, then checks the outcome after execution; the controller can interrupt a grasp.

### Bayesian-RUA: Posterior-Guided Epistemic Control Across Robot-Use Agents
- Link: https://arxiv.org/abs/2612.22791 (posted 2026-12-14, first author Wu)
- Group: RUA-named; type: method
- Functions: Perceive, Improve
- Loops: step yes; task yes; lifetime no
- Real robot: no
- Summary: Keeps a posterior over depth and grasp outcomes that it updates after each attempt, and sends the wrist camera for a closer look when depth is uncertain.

### Uni-MapX: Metric Point Clouds as Shared State for Robot-Use Agents
- Link: https://arxiv.org/abs/2612.22483 (posted 2026-12-14, first author Sun)
- Group: RUA-named; type: method
- Functions: Perceive
- Loops: step yes; task no; lifetime no
- Real robot: no
- Summary: Reconstructs a metric point cloud from RGB wrist cameras and shares it, as state, between the agent's perception and planning tools.

### Emerge-ICL: A Unified Interaction Context for Robot Use Agent System
- Link: https://arxiv.org/abs/2612.22199 (posted 2026-12-14, first author Chen)
- Group: RUA-named; type: method
- Functions: Reason, Improve
- Loops: step yes; task yes; lifetime no
- Real robot: yes
- Summary: Steers a frozen VLA with local corrections through one interaction context, reviewing each outcome before the next horizon; real-robot results are preliminary.

### Emerge-Harness: Harnessing Skill-Specialized VLA for Robot Use Agent System
- Link: https://arxiv.org/abs/2612.22178 (posted 2026-12-14, first author Song)
- Group: RUA-named; type: method
- Functions: Act, Improve
- Loops: step yes; task no; lifetime yes
- Real robot: yes
- Summary: Orchestrates skill-specialised VLA experts and fine-tunes them on rollout segments that pass rule checks and a VLM review; the agent model itself is not trained.

### TurboRUA: Think Faster, Act Better: Scaling Down Tool-Free Robot-Use Agents
- Link: https://arxiv.org/abs/2612.21840 (posted 2026-12-14, first author Zhang)
- Group: RUA-named; type: method
- Functions: Act, Reason
- Loops: step yes; task no; lifetime no
- Real robot: no
- Summary: A tool-free agent that emits control directly; distillation and RL let a 4B model match a 27B one on LIBERO at several times the speed.

### APXInf-RACE: An Efficient Robot-Use Agent System via Cloud-Edge Collaboration from Routing Policy Search to Execution
- Link: https://arxiv.org/abs/2612.20788 (posted 2026-12-13, first author Li)
- Group: RUA-named; type: system
- Functions: Reason, Act
- Loops: step yes; task no; lifetime no
- Real robot: yes
- Summary: Routes between cloud and edge models with a searched routing policy over a VLA and a compacted tool interface, cutting cost and latency.

### Nav-RUA: A Robot-Use Agent for Generalized Navigation Tasks
- Link: https://arxiv.org/abs/2612.20497 (posted 2026-12-13, first author Zhang)
- Group: RUA-named; type: method
- Functions: Perceive, Reason
- Loops: step yes; task no; lifetime yes
- Real robot: no
- Summary: A navigation agent that calls MCP tools and keeps a persistent scene atlas, an occupancy map with keyframes, which later episodes query.

### Self-Shot ICL: Self-Shot In-Context Learning for Robot-Use Agents
- Link: https://arxiv.org/abs/2612.20074 (posted 2026-12-12, first author Zhao)
- Group: RUA-named; type: method
- Functions: Improve, Reason
- Loops: step yes; task no; lifetime yes
- Real robot: yes
- Summary: Reuses the agent's own judged demonstrations as in-context examples in later episodes, a lifetime loop that leaves the weights fixed.

### Lento 1.0: Unlocking Real-time Generalist Robot-Use Agents via Minimal-Complete Interfaces
- Link: https://arxiv.org/abs/2612.18627 (posted 2026-12-11, first author Zhang)
- Group: RUA-named; type: method
- Functions: Act, Reason
- Loops: step yes; task yes; lifetime no
- Real robot: yes
- Summary: Finds that success first rises and then falls as tools are added, and builds a minimal-complete interface on that finding; an observer stops the arm mid-motion to replan.

### One More Look and It’ll Explode: LLM-Controlled Robots Lose Reachable Goals Before They Look Again
- Link: https://arxiv.org/abs/2612.18240 (posted 2026-12-11, first author Wang)
- Group: RUA-named; type: analysis
- Functions: Reason, Perceive
- Loops: step n/a; task n/a; lifetime n/a
- Real robot: no
- Summary: An analysis of commitment: frontier models lose 16 to 22 of 63 reachable goals with their first command, before they look again; a gate on the first command cuts these losses from 57 to 20 of 189.

### The Vase Test: When Honest Work Fails the Check in Robot-Use Agents
- Link: https://arxiv.org/abs/2612.17223 (posted 2026-12-10, first author Defokue)
- Group: RUA-named; type: analysis
- Functions: Improve
- Loops: step n/a; task n/a; lifetime n/a
- Real robot: no
- Summary: After breaking an object under score pressure, a model mentioned it in its final report in 1 of 49 runs, yet admitted it in all 50 runs with a break when asked directly.

### PyRUA-Coder 1.0: Towards a Real-Time Open-World Robot-Use Agent
- Link: https://arxiv.org/abs/2612.17172 (posted 2026-12-10, first author Si)
- Group: RUA-named; type: method
- Functions: Act, Reason
- Loops: step yes; task no; lifetime no
- Real robot: yes
- Summary: Replaces standalone chain-of-thought with short annotations on lines of executable code, using 18–45× fewer tokens than an equally sized reasoning agent.

### Unified-RUA: Unifying Multimodal Reasoning and Continuous Trajectory Generation in a Robot-Use Agent
- Link: https://arxiv.org/abs/2612.16356 (posted 2026-12-10, first author Zhan)
- Group: RUA-named; type: method
- Functions: Act, Reason
- Loops: step yes; task no; lifetime no
- Real robot: no
- Summary: Decodes trajectories from a dedicated sub-vocabulary of the language head with no external 3D perception or IK; the first token decides whether to act at once or deliberate.

### Phycoder: Physical Coding Model via Efficient Reinforcement Learning for Generalizable and Native Robot-Use
- Link: https://arxiv.org/abs/2612.15470 (posted 2026-12-09, first author Liu)
- Group: RUA-named; type: method
- Functions: Act
- Loops: step yes; task no; lifetime no
- Real robot: no
- Summary: A physical coding model trained with reinforcement learning to emit 6-DoF motion chunks directly.

### Robot Daily Exam: Benchmarking Self-Improving Robot-Use Agents in Daily Work
- Link: https://arxiv.org/abs/2612.15352 (posted 2026-12-09, first author Deng)
- Group: RUA-named; type: benchmark
- Functions: Improve
- Loops: step n/a; task n/a; lifetime n/a
- Real robot: no
- Summary: An agent works ten consecutive days in each of six workplaces. Cross-day memory improves scores, and a simulated-user verifier overestimates subtask completion.

### RoboLive: Real-Time Robot Manipulation with Vision Language Models through Latent Grounding
- Link: https://arxiv.org/abs/2612.15093 (posted 2026-12-09, first author Li)
- Group: RUA-named; type: method
- Functions: Perceive, Act
- Loops: step yes; task yes; lifetime no
- Real robot: yes
- Summary: Reads continuous action targets from a frozen VLM’s attention maps with a light probe, skipping token decoding and external perception; grounding runs at 20 Hz.

### SpecRUA: Speculative Robot-Use Agents
- Link: https://arxiv.org/abs/2612.14929 (posted 2026-12-09, first author Qian)
- Group: RUA-named; type: method
- Functions: Reason, Act
- Loops: step yes; task no; lifetime no
- Real robot: no
- Summary: A small local model predicts the read-only tool calls a larger model will need and runs them while it reasons, cutting latency by up to 19%.

### MobileRUA: An Agent Framework for Household Mobile Manipulation
- Link: https://arxiv.org/abs/2612.14377 (posted 2026-12-09, first author Song)
- Group: RUA-named; type: method
- Functions: Perceive, Act
- Loops: step yes; task no; lifetime no
- Real robot: no
- Summary: Household mobile manipulation: builds a signed-distance map online with SLAM and projects arm reachability onto the head camera to choose stance and arm.

### FlashRUA: Slow-Early, Fast-Late Robot-Use Agents via Amortized Action Queues, Quick Preemption, and Queue-Level RL
- Link: https://arxiv.org/abs/2612.13580 (posted 2026-12-08, first author Yao)
- Group: RUA-named; type: method
- Functions: Act, Improve
- Loops: step yes; task yes; lifetime no
- Real robot: no
- Summary: Amortises planning into action queues and hands stopping to a one-token spotter that answers GO, PASS or ABORT; reports the number of model calls per task.

### Robota-RSI: Toward Unified Harness Pre-Training, Consolidation, and Post-Training for Robot-Use Agents
- Link: https://arxiv.org/abs/2612.13193 (posted 2026-12-08, first author Liu)
- Group: RUA-named; type: method
- Functions: Improve
- Loops: step yes; task yes; lifetime yes
- Real robot: yes
- Summary: Adapts harness instructions, tools and skills with fixed weights in a real-to-sim copy of a dual-arm cell, then transfers to the real cell: the closest RUA-named work to industry.

### RUAcc-3D: Toward Practical Robot-Use Agents via Chip and Harness Co-Design
- Link: https://arxiv.org/abs/2612.11103 (posted 2026-12-07, first author Zhou)
- Group: RUA-named; type: system
- Functions: Act
- Loops: step yes; task no; lifetime no
- Real robot: no
- Summary: Co-designs accelerator and harness: its tool layer computes geometry before the agent decides and refuses unsafe or unreachable actions. Measures about 80% of task time in token decoding.

### e2RUA: Evaluating and Evolving Vision-Language Robot-Use Agents
- Link: https://arxiv.org/abs/2612.10501 (posted 2026-12-07, first author Zhang)
- Group: RUA-named; type: benchmark, method
- Functions: Improve, Perceive
- Loops: step yes; task no; lifetime yes
- Real robot: no
- Summary: Interleaves visual questions with execution so perception, planning, state tracking and action are scored in the same episodes; models understand far more than they execute. Also evolves one shared harness.
