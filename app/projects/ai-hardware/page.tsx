import Image from "next/image";
import { Intro, NextProject, meta } from "../shared";
export const metadata = meta("ai-hardware","AI hardware","Research on compute-in-memory accelerators, FPGA deployment and the practical work of bringing up experimental hardware in Hong Kong, Belgium and New Haven.","/hkust.webp");
export default function Hardware(){
 return <article className="wrap project">
  <Intro title="AI hardware">How much time and energy does a neural network actually save once you account for moving its data?</Intro>
  <div className="feature lab"><figure><Image src="/hkust.webp" width={1011} height={947} preload alt="Student researchers at the HKUST Summer Undergraduate Research Program Symposium."/><figcaption>With fellow student researchers at HKUST, summer 2025.</figcaption></figure>
  <div><h2>Getting data on and off the chip</h2>
  <p>At the Hong Kong University of Science and Technology (HKUST), I worked on a custom 28 nm accelerator in the Spintronic Quantum Material Laboratory. The chip uses magnetic tunnel junctions (MTJs) to perform computations inside memory, reducing the need to move data between memory and a processor.</p>
  <p>I integrated a Zynq-7020 control board with the accelerator and debugged data transfers. I used TensorFlow Lite (TFLite) and Python to benchmark how pruning weights and reducing numerical precision affected latency, throughput and energy use.</p></div></div>
  <section className="split"><h2>Simulating a probabilistic bit</h2><div><p>In a separate part of my Hong Kong research, I used Verilog to model a bit with a programmable probability of flipping. A single output tells you very little about whether that bit works.</p>
  <p>I tested whether the observed flip rates matched the programmed probabilities across repeated trials. Longer bitstreams brought the averages closer to their targets. I then connected these components in a LeNet-style convolutional network for classifying 15 by 15 pixel images of handwritten digits.</p>
  <a href="/tetelman-report.pdf" className="textlink">Read my Tetelman research report (PDF)</a></div></section>
  <section className="split"><div><h2>Yale Intelligent Computing Lab</h2></div><div>
  <p>At Yale from 2024 to 2025, I used PyTorch to study how pruning and quantization affected transformer inference. I compared latency, memory use, power and accuracy on Raspberry Pi and FPGA platforms. I also worked on an FPGA implementation of NanoGPT and studied compute-in-memory architectures.</p>
  <p>In a separate FPGA project, I implemented a convolutional network accelerator on a Xilinx Alveo U55C using TAPA and high-level synthesis. I studied how memory traffic limited the number of operations we could run in parallel. The accelerator reached about 29 billion floating-point operations per second.</p></div></section>
  <section className="split"><div><h2>UCLouvain</h2></div><div>
  <p>In summer 2024, when the Martin Andraud group moved its lab from Finland to Belgium, I helped get the experimental computing setup running again for using a mixed-signal platform with a RISC-V core.</p>
  <p>I wrote an A-Core configuration and troubleshooting guide so the next researcher could reproduce the setup.</p></div></section>
  <NextProject slug="edgepulse" title="EdgePulse"/>
 </article>;
}
