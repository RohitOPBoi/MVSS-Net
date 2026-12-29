# Blind Spot | MVSS-Net

Two foxes stand beside the water. Part of the photograph has been altered. Where would you look first?

![Blind Spot manga cover with a photographer looking through a camera](showcase/screenshots/cover-final.jpg)

**Blind Spot** is an interactive manga about image manipulation detection. This fork adds a [browser experience](showcase/) to [dong03/MVSS-Net](https://github.com/dong03/MVSS-Net), the research code by Xinru Chen, Chengbo Dong, Jiaqi Ji, Juan Cao and Xirong Li. The model, inference code and evaluation pipeline are unchanged.

[Run the frontend](#run-the-frontend) · [Original notebook](demo.ipynb) · [Benchmarks](#trained-models) · [ICCV paper](https://arxiv.org/abs/2104.06832)

## Run the frontend

From the repository root, start a local server with Python 3.

```sh
python -m http.server 8793 --bind 127.0.0.1 --directory showcase
```

Open [Blind Spot in your browser](http://127.0.0.1:8793/). Scroll to focus the camera or select **Begin investigation** to play the opening. The frontend includes its fonts, artwork and animation libraries. It requires no GPU, checkpoint or package installation.

## Inside the investigation

![Three opening panels showing the camera, the foxes and the water](showcase/screenshots/panels.jpg)

### 01 · Evidence

Move the 2× lens over a detail and click to pin it. Switch between **Detail**, **Prediction** and **Annotation** to compare the same pixels. With keyboard focus on the photograph, use the arrow keys to move, Enter to pin and Escape to release. The courtyard photograph is an authentic control with no supplied annotation.

![Inspection lens and image comparison controls](showcase/screenshots/optic.jpg)

### 02 · Method

Follow the illustrated eyes as they separate into the edge and noise branches, then merge into a single prediction. Select **View input** to return to the photograph. The eyes illustrate the architecture. The photographs, prediction maps and reference mask come directly from the [demo notebook](demo.ipynb).

![Manga panels representing the edge and noise branches](showcase/screenshots/fusion.jpg)

### 03 · Results

Switch the training dataset and compare MVSS-Net with FCN across four test sets using image-level AUC or F1. The charts reproduce the published values below. The browser displays saved outputs and does not run inference on new images.

![Interactive comparison of reported image-level scores](showcase/screenshots/result.jpg)

See the [frontend notes](showcase/README.md) for asset sources, credits and reduced-motion controls.

---

## Original MVSS-Net research

**Code and models for ICCV 2021 paper: *Image Manipulation Detection by Multi-View Multi-Scale Supervision***

![MVSS-Net architecture](https://raw.githubusercontent.com/dong03/picture/main/framework.jpg)
### Update
- ***22.06.02***, MVSS-Net++ is accepted by ***T-PAMI***, check the [paper](https://ieeexplore.ieee.org/document/9789576/).

- ***22.02.17***, Pretrained model for [Real-World Image Foregery Localization Challange](https://tianchi.aliyun.com/competition/entrance/531945/introduction)


- ***21.12.17***,  Something new: MVSS-Net++

We now have an improved version of MVSS-Net, denoted as MVSS-Net++. Check [here](mvssnetplus.md).

### Environment

+ Ubuntu 16.04.6 LTS
+ Python 3.6
+ cuda10.1+cudnn7.6.3

  

### Requirements
+ Install [nvidia-apex](https://github.com/NVIDIA/apex) and move it to current directory.
+ Install the [Python dependencies](requirements.txt) with `pip install -r requirements.txt`.



### Usage
#### Dataset

An example of the dataset index file is given as [data/CASIAv1plus.txt](data/CASIAv1plus.txt), where each line contains:
```angular2html
img_path mask_path label
```
- 0 represents the authentic and 1 represents the manipulated. 
- For an authentic image,  the mask_path is "None".
- For wild images without mask groundtruth, the index should at least contain "img_path" per line.  

##### Training sets

+ [DEFACTO-84k](./data/DEFACTO84k-train.txt)
+ [CASIAv2](./data/CASIAv2.txt) / [Edge-Mask](./data/edge_mask.zip)

##### Test sets

+ [DEFACTO-12k](./data/DEFACTO12k-test.txt)
+ [Columbia](./data/Columbia.txt) 
+ [COVER](./data/COVERAGE.txt)
+ [NIST16](./data/NIST16.txt)
+ [CASIAv1plus](./data/CASIAv1plus.txt): Note that some of the authentic images in [CASIAv1](./data/CASIAv1.txt) also appear in CASIAv2. With those images fully replaced by Corel images that are new to both CASIAv1 and CASIAv2, we constructed a revision of CASIAv1 termed as CASIAv1plus. We recommend to use CASIAv1plus as an alternative to the original CASIAv1.  


#### <span id = "jump">Trained Models</span>

We offer FCNs and MVSS-Nets trained on CASIAv2 and DEFACTO_84k, respectively. Please download the models and place them in the [ckpt](ckpt) directory:
+ [百度网盘](https://pan.baidu.com/s/1qbBulvsJ9FReUlng5zDYPg) (提取码：mvss)
+ [Google drive](https://drive.google.com/drive/folders/1CztGkd91xF1QqEXuc2n8rVDTBJ7X695U?usp=sharing)


The performance of these models for image-level manipulation detection (metric: AUC and image-level F1) is as follows. More details are reported in the [paper](https://arxiv.org/abs/2104.06832).

##### Performance metric: AUC
|   Model  | Training data | CASIAv1plus | Columbia |  COVER | DEFACTO-12k |
|:--------:|:-------------:|:-------:|:--------:|:------:|:-----------:|
| MVSS_Net | CASIAv2       | 0.932   | 0.980    | 0.731  | 0.573       |
| MVSS_Net | DEFACTO-84k   | 0.771   | 0.563    | 0.525  | 0.886      |
| FCN      | CASIAv2       | 0.769   | 0.762    | 0.541  | 0.551       |
| FCN      | DEFACTO-84k   | 0.629   | 0.535    | 0.543  | 0.840       |


##### Performance metric: Image-level F1 (threshold=0.5)

|   Model  | Training data | CASIAv1plus | Columbia |  COVER | DEFACTO-12k |
|:--------:|:-------------:|:-------:|:--------:|:------:|:-----------:|
| MVSS_Net | CASIAv2       | 0.759   | 0.802    | 0.244  | 0.404       |
| MVSS_Net | DEFACTO-84k   | 0.685   | 0.353    | 0.360  | 0.799       |
| FCN      | CASIAv2       | 0.684   | 0.481    | 0.180  | 0.458       |
| FCN      | DEFACTO-84k   | 0.561   | 0.492    | 0.511  | 0.709       |



#### Inference & Evaluation
You can specify which pre-trained model to use by setting *model_path* in [do_pred_and_eval.sh](do_pred_and_eval.sh). Given a *test_collection* (e.g. CASIAv1plus or DEFACTO12k-test), the prediction maps and evaluation results will be saved under *save_dir*. The default threshold is set as 0.5.

```
bash do_pred_and_eval.sh $test_collection
#e.g. bash do_pred_and_eval.sh CASIAv1plus
```
For inference only, use following command to skip evaluation:
```
bash do_pred.sh $test_collection
#e.g. bash do_pred.sh CASIAv1plus
```


#### Demo

+ [demo.ipynb](./demo.ipynb): A step-by-step notebook tutorial showing the usage of a pre-trained model to detect manipulation in a specific image.



### Citation
If you find this work useful in your research, please consider citing:
```
@InProceedings{MVSS_2021ICCV,  
  author = {Chen, Xinru and Dong, Chengbo and Ji, Jiaqi and Cao, juan and Li, Xirong},  
  title = {Image Manipulation Detection by Multi-View Multi-Scale Supervision},  
  booktitle = {The IEEE International Conference on Computer Vision (ICCV)},  
  year = {2021}  
}

@ARTICLE{MVSS_2022TPAMI,
  author={Dong, Chengbo and Chen, Xinru and Hu, Ruohan and Cao, Juan and Li, Xirong},
  journal={IEEE Transactions on Pattern Analysis and Machine Intelligence}, 
  title={MVSS-Net: Multi-View Multi-Scale Supervised Networks for Image Manipulation Detection}, 
  year={2022},
  volume={},
  number={},
  pages={1-14},
  doi={10.1109/TPAMI.2022.3180556}
}
```
### Acknowledgments
- [Nvidia-apex](https://github.com/NVIDIA/apex) is adopted for semi-precision training/inferencing.
- The implement of DA module is based on the  [awesome-semantic-segmentation-pytorch](https://github.com/Tramac/awesome-semantic-segmentation-pytorch).
### Contact

If you enounter any issue when running the code, please feel free to reach us either by creating a new issue in the github or by emailing

+ Xinru Chen (chen_xinru1999@163.com)
+ Chengbo Dong (dongchengbo@ruc.edu.cn)
