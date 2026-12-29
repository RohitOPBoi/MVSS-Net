# MVSS-Net

Image manipulation detection and localization with the original MVSS-Net architecture. This repository contains the model, inference code and evaluation metrics.

## Research credits

Xinru Chen, Chengbo Dong, Jiaqi Ji, Juan Cao and Xirong Li introduced MVSS-Net in [Image Manipulation Detection by Multi-View Multi-Scale Supervision](https://arxiv.org/abs/2104.06832), ICCV 2021. The model and evaluation code come from [dong03/MVSS-Net](https://github.com/dong03/MVSS-Net). This distribution keeps the MVSS-Net path and removes the separate FCN baseline.

## Inference and evaluation

The original inference environment uses Python 3.6, PyTorch 1.5.1, CUDA 10.1 and [NVIDIA Apex](https://github.com/NVIDIA/apex). Install the pinned packages in a compatible environment with `python -m pip install -r requirements.txt` and install a compatible Apex build separately.

Supply an [original MVSS-Net checkpoint](https://github.com/dong03/MVSS-Net#trained-models) and your own test list. For evaluation, each line contains an image path, mask path and label separated by spaces. Use `None 0` after the path for authentic images and a binary mask path followed by `1` for manipulated images. Include both classes and use unique image basenames.

```sh
python inference.py --model_path ckpt/mvssnet_casia.pt --test_file data/test.txt --resize 512 --save_dir save_out
python evaluate.py --model_name ckpt/mvssnet_casia.pt --gt_file data/test.txt --pred_dir save_out --th 0.5
```

| Setting | Value |
| --- | --- |
| Backbone | ResNet-50 with Sobel and constrained convolution |
| Inference size | 512 x 512 by default |
| Pixel threshold | `--th`, default 0.5 |
| Image score | Maximum predicted pixel score |
| Image threshold | 0.5, fixed in evaluate.py |

Inference saves prediction maps at the original image dimensions. Evaluation reports mean pixel F1 on manipulated images, image-level accuracy, sensitivity, specificity, F1, ROC AUC and combined F1. The commands above write the maps and ROC data under `save_out/test/mvssnet_casia/`.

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
