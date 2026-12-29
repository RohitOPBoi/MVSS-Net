# Blind Spot

An interactive manga about image manipulation detection, made for the MVSS-Net repository. The cover and chapter illustrations are original artwork. The photographs and model outputs come from the existing [demo notebook](https://github.com/dong03/MVSS-Net/blob/master/demo.ipynb).

## Run locally

From this folder, run `python -m http.server 8793 --bind 127.0.0.1` and open [Blind Spot](http://127.0.0.1:8793/). The frontend is a static site with no build step. It runs without a GPU, model weights or a Python inference server.

## Reading the issue

- Scroll through the opening or choose **Begin investigation**. Scrolling, tapping or pressing a key interrupts automatic playback.
- In **Evidence**, use **Inspect now** to reach the interactive frame. Move or tap the magnifier to inspect a detail. Focus the image to use arrow keys. Enter pins the lens and Escape releases it.
- Switch between **Detail**, **Prediction** and **Annotation** at the same point. The courtyard is a separate authentic example and has no annotation.
- In **Method**, select individual branches or scroll to combine them. The eyes illustrate the two branches. The final map is a saved prediction.
- In **Results**, change the training set and metric to compare the Lite results. The system reduced-motion setting provides a shorter path with manual controls.

## Sources

The first two embedded notebook photographs are stored in `assets/fox.png` and `assets/court.png`. Their unthresholded 8-bit prediction images are `map.png` and `control.png`. The supplied reference mask for the foxes is `truth.png`. The lens magnifies these 384 × 256 rasters. Bright responses are evidence to inspect and cannot establish authorship or intent.

The fox and courtyard examples come from the original MVSS-Net notebook. The results chapter uses the [Lite detection-head study](../src/reports/aggregate_multiseed.json) across seeds 7, 42 and 123. Original research by Xinru Chen, Chengbo Dong, Jiaqi Ji, Juan Cao and Xirong Li, [Image Manipulation Detection by Multi-View Multi-Scale Supervision](https://arxiv.org/abs/2104.06832), ICCV 2021.

The cover was generated specifically for this presentation with OpenAI image generation. The comic panels are illustrative and separate from the scientific images. Local assets include GSAP 3.13.0 and ScrollTrigger under the [GSAP standard license](https://gsap.com/standard-license), and Fontsource distributions of Anton, Bangers, IBM Plex Mono and Manrope with their corresponding license files.
