import Image from "next/image";
import { Intro, NextProject, meta } from "../shared";
const repo = "https://github.com/jelsayyid/radar-navigation";
export const metadata = meta("radar-navigation", "Radar-Guided Navigation", "Onboard neural depth estimation, obstacle avoidance and occupancy mapping with a single 77 GHz radar. See the robot in motion and compare two indoor mapping runs.", "/radar.webp");

export default function Radar(){
  return <article className="wrap project">
    <Intro title="Radar-Guided Navigation">For a wireless sensing project at Yale in 2026, we built a robot that navigates indoors using millimeter-wave radar as its only external sensor for obstacle detection.</Intro>
    <section id="demo" className="demo">
      <video controls muted playsInline preload="metadata" poster="/demo.webp" width="720" height="1280" aria-label="A 14-second silent recording of the robot navigating around an obstacle during a supervised indoor test." src="/navigation.mp4"/>
      <div><h2>Onboard perception and control</h2>
        <p>A neural network on the robot estimates the distance to surfaces across the radar’s field of view. We used those estimates both to steer around obstacles in real time and to reconstruct a map of the space the robot traveled through.</p>
        <p>During supervised runs, the controller checked whether detections persisted across frames. When motion made the readings ambiguous, the robot paused for a fresh measurement before choosing a direction.</p>
        <p>I built this robot with my teammates Tejas Bharadwaj and Wenqian Zhang.</p>
        <a className="textlink" href={repo}>View project source</a></div>
    </section>
    <div className="split rig"><figure><Image src="/radar.webp" alt="Front view of the radar and capture boards fixed to the green mount above the wheeled base." width={1600} height={1438}/><figcaption>TI AWR1843 radar in front, DCA1000 capture board behind it.</figcaption></figure>
    <div><h2>System architecture</h2>
    <ol className="pipeline">
      <li>A 77 GHz MIMO radar with three transmitters and four receivers captures about 20 frames per second.</li>
      <li>On a Jetson Orin Nano, we process range, Doppler and angle information for a pretrained depth model running with ONNX Runtime and CUDA.</li>
      <li>ROS 2 carries motion commands to the TurtleBot3. A watchdog stops the motors if the command stream drops out.</li>
      <li>For mapping, we combine each radar scan with wheel travel and inertial heading to locate obstacles on a grid of 5 cm cells.</li>
    </ol></div></div>
    <section className="prose"><h2>Keeping the map aligned with a moving robot</h2>
      <p>The radar delivered about four frames in the time it took the Jetson to process one. Queuing every frame would have left the robot making decisions on increasingly old measurements. We kept only the newest complete frame, which gave us four to five depth estimates per second.</p>
      <p>For the map, the important moment was when the radar captured a frame. By the time inference finished, the robot could already be facing a different direction. We placed each scan at the robot’s estimated position and heading at capture time and corrected a measured range bias of about 15 cm.</p>
    </section>
    <div className="radarMaps">
      <figure>
        <Image src="/radar-opening.webp" width={312} height={403} alt="Blue radar beams extend beyond a predicted wall along a proposed path 40 cm wide."/>
        <figcaption>A new scan reaches past a wall in the earlier map, suggesting an opening.</figcaption>
      </figure>
      <figure>
        <Image src="/radar-corridors.webp" width={712} height={438} alt="Two mapped corridors meet at 103 degrees. The plot shows average errors of 0.30 m and 0.11 m and an angular error of 13 degrees."/>
        <figcaption>The blue line traces the robot’s path. We fitted the black lines to the mapped walls to estimate corridor widths and the angle of the turn.</figcaption>
      </figure>
    </div>
    <section className="results"><h2>Measuring drift over two indoor routes</h2>
      <p>Each route ended at its starting mark. We measured how far the robot’s estimated endpoint fell from that mark.</p>
      <table><thead><tr><th scope="col">Indoor route</th><th scope="col">Distance</th><th scope="col">Scans</th><th scope="col">Endpoint gap</th></tr></thead>
      <tbody><tr><th scope="row">Room and corridor</th><td>25.2 m</td><td>823</td><td>54.5 cm</td></tr><tr><th scope="row">Rectangle</th><td>10.2 m</td><td>518</td><td>19 cm</td></tr></tbody></table>
      <p>We compared wheel and inertial odometry against a SLAM system that also matched radar scans. On both recordings, scan matching made the position estimates worse, so we used odometry alone for the final maps. Both runs took place in one lab, and the radar still has a blind zone at close range.</p>
      <a className="textlink" href={repo+"/blob/main/mmwave_depth/radar_depth_navigation/docs/MAPPING_PIPELINE.md"}>Read the mapping experiments</a>
    </section>
    <NextProject slug="ai-hardware" title="AI hardware"/>
  </article>;
}
