I am a final-year PhD student in Robot Learning at the University of Edinburgh, advised by [Subramanian Ramamoorthy](https://assistive-autonomy.ed.ac.uk/) and [Steve Tonneau](https://stonneau.github.io/). My research focuses on enabling robots to reliably perform contact-rich manipulation tasks under uncertainty.

I am particularly interested in how robots can use **physical contact as Bayesian evidence** about the world. While vision provides broad information about the environment, contact provides local and precise information about geometry, pose, and the state of an interaction. My research explores how these complementary observations can be combined to update beliefs about the environment and improve both perception and control.

<figure class="contact-demo">
  <video controls muted playsinline preload="metadata" width="960" height="540" aria-label="ContactFusion robot probing demonstration" aria-describedby="contact-caption">
    <source src="/contact-fusion-new.mp4" type="video/mp4">
    <source src="https://media.slid.es/videos/2436019/eQicRPXK/contact_fusion_new.mp4" type="video/mp4">
    <a href="https://media.slid.es/videos/2436019/eQicRPXK/contact_fusion_new.mp4">Watch the ContactFusion demonstration</a>
  </video>
  <figcaption id="contact-caption">The robot probes the surface (top left). The two visualisations show how ContactFusion updates its surface estimate with each contact.</figcaption>
</figure>

A central part of my work is Bayesian inference for robotics. I use Monte Carlo inference methods, including Markov chain Monte Carlo (MCMC) and Sequential Monte Carlo (SMC), to represent and update beliefs under uncertainty. I am particularly interested in combining probabilistic programming languages with simulation-in-the-loop, allowing physics simulators to serve as generative models for inference from visual and contact observations.

I also study how the resulting posterior beliefs can directly inform robot actions. My work combines probabilistic inference with sampling-based planning and control, using contact information not only to estimate the world but also to adapt how a robot explores and interacts with it.

Overall, my research aims to close the loop between perception and physical interaction, using tools from simulation-based inference and control to make robotic manipulation more robust under uncertainty.

For a more detailed description of the projects I have been working on, please see the slides linked under the corresponding project entries below.
