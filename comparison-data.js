/**
 * [INPUT]: 依赖本批次部署版原图、无损成图与预览文件
 * [OUTPUT]: 对外提供配对画廊的 10 张原图、50 组双模型结果
 * [POS]: 独立对比页静态数据，文件路径均相对于对比页目录
 * [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
 */
window.COMPARISON_DATA = {
  "testTime": "2026-11-28 00:17:33",
  "templates": [
    {"id": "long", "name": "斜阳长影"},
    {"id": "cool", "name": "冷调日光"},
    {"id": "daywarm", "name": "日光暖灯"},
    {"id": "night", "name": "暖灯静夜"},
    {"id": "teal", "name": "青橙"}
  ],
  "samples": [
    {
      "id": "01", "name": "餐客厅2.jpeg",
      "original": {
        "src": "assets/originals/01.jpg", "thumb": "assets/thumbs/01.webp",
        "width": 2010, "height": 1130
      },
      "pairs": {
        "long": {
          "left": {
            "src": "assets/previews/01-long-left.webp", "fullSrc": "assets/results/01-long-left.webp",
            "width": 2816, "height": 1584
          },
          "right": {
            "src": "assets/previews/01-long-right.webp", "fullSrc": "assets/results/01-long-right.webp",
            "width": 2848, "height": 1600
          }
        },
        "cool": {
          "left": {
            "src": "assets/previews/01-cool-left.webp", "fullSrc": "assets/results/01-cool-left.webp",
            "width": 2816, "height": 1584
          },
          "right": {
            "src": "assets/previews/01-cool-right.webp", "fullSrc": "assets/results/01-cool-right.webp",
            "width": 2848, "height": 1600
          }
        },
        "daywarm": {
          "left": {
            "src": "assets/previews/01-daywarm-left.webp", "fullSrc": "assets/results/01-daywarm-left.webp",
            "width": 2816, "height": 1584
          },
          "right": {
            "src": "assets/previews/01-daywarm-right.webp", "fullSrc": "assets/results/01-daywarm-right.webp",
            "width": 2848, "height": 1600
          }
        },
        "night": {
          "left": {
            "src": "assets/previews/01-night-left.webp", "fullSrc": "assets/results/01-night-left.webp",
            "width": 2816, "height": 1584
          },
          "right": {
            "src": "assets/previews/01-night-right.webp", "fullSrc": "assets/results/01-night-right.webp",
            "width": 2848, "height": 1600
          }
        },
        "teal": {
          "left": {
            "src": "assets/previews/01-teal-left.webp", "fullSrc": "assets/results/01-teal-left.webp",
            "width": 2816, "height": 1584
          },
          "right": {
            "src": "assets/previews/01-teal-right.webp", "fullSrc": "assets/results/01-teal-right.webp",
            "width": 2848, "height": 1600
          }
        }
      }
    },
    {
      "id": "02", "name": "餐客厅4.png",
      "original": {
        "src": "assets/originals/02.png", "thumb": "assets/thumbs/02.webp",
        "width": 3072, "height": 1728
      },
      "pairs": {
        "long": {
          "left": {
            "src": "assets/previews/02-long-left.webp", "fullSrc": "assets/results/02-long-left.webp",
            "width": 2816, "height": 1584
          },
          "right": {
            "src": "assets/previews/02-long-right.webp", "fullSrc": "assets/results/02-long-right.webp",
            "width": 2848, "height": 1600
          }
        },
        "cool": {
          "left": {
            "src": "assets/previews/02-cool-left.webp", "fullSrc": "assets/results/02-cool-left.webp",
            "width": 2816, "height": 1584
          },
          "right": {
            "src": "assets/previews/02-cool-right.webp", "fullSrc": "assets/results/02-cool-right.webp",
            "width": 2848, "height": 1600
          }
        },
        "daywarm": {
          "left": {
            "src": "assets/previews/02-daywarm-left.webp", "fullSrc": "assets/results/02-daywarm-left.webp",
            "width": 2816, "height": 1584
          },
          "right": {
            "src": "assets/previews/02-daywarm-right.webp", "fullSrc": "assets/results/02-daywarm-right.webp",
            "width": 2848, "height": 1600
          }
        },
        "night": {
          "left": {
            "src": "assets/previews/02-night-left.webp", "fullSrc": "assets/results/02-night-left.webp",
            "width": 2816, "height": 1584
          },
          "right": {
            "src": "assets/previews/02-night-right.webp", "fullSrc": "assets/results/02-night-right.webp",
            "width": 2848, "height": 1600
          }
        },
        "teal": {
          "left": {
            "src": "assets/previews/02-teal-left.webp", "fullSrc": "assets/results/02-teal-left.webp",
            "width": 2816, "height": 1584
          },
          "right": {
            "src": "assets/previews/02-teal-right.webp", "fullSrc": "assets/results/02-teal-right.webp",
            "width": 2848, "height": 1600
          }
        }
      }
    },
    {
      "id": "03", "name": "厨房1.jpg",
      "original": {
        "src": "assets/originals/03.jpg", "thumb": "assets/thumbs/03.webp",
        "width": 939, "height": 548
      },
      "pairs": {
        "long": {
          "left": {
            "src": "assets/previews/03-long-left.webp", "fullSrc": "assets/results/03-long-left.webp",
            "width": 2816, "height": 1584
          },
          "right": {
            "src": "assets/previews/03-long-right.webp", "fullSrc": "assets/results/03-long-right.webp",
            "width": 2848, "height": 1600
          }
        },
        "cool": {
          "left": {
            "src": "assets/previews/03-cool-left.webp", "fullSrc": "assets/results/03-cool-left.webp",
            "width": 2816, "height": 1584
          },
          "right": {
            "src": "assets/previews/03-cool-right.webp", "fullSrc": "assets/results/03-cool-right.webp",
            "width": 2848, "height": 1600
          }
        },
        "daywarm": {
          "left": {
            "src": "assets/previews/03-daywarm-left.webp", "fullSrc": "assets/results/03-daywarm-left.webp",
            "width": 2816, "height": 1584
          },
          "right": {
            "src": "assets/previews/03-daywarm-right.webp", "fullSrc": "assets/results/03-daywarm-right.webp",
            "width": 2848, "height": 1600
          }
        },
        "night": {
          "left": {
            "src": "assets/previews/03-night-left.webp", "fullSrc": "assets/results/03-night-left.webp",
            "width": 2816, "height": 1584
          },
          "right": {
            "src": "assets/previews/03-night-right.webp", "fullSrc": "assets/results/03-night-right.webp",
            "width": 2848, "height": 1600
          }
        },
        "teal": {
          "left": {
            "src": "assets/previews/03-teal-left.webp", "fullSrc": "assets/results/03-teal-left.webp",
            "width": 2816, "height": 1584
          },
          "right": {
            "src": "assets/previews/03-teal-right.webp", "fullSrc": "assets/results/03-teal-right.webp",
            "width": 2848, "height": 1600
          }
        }
      }
    },
    {
      "id": "04", "name": "客厅_过暗.jpeg",
      "original": {
        "src": "assets/originals/04.jpg", "thumb": "assets/thumbs/04.webp",
        "width": 1362, "height": 766
      },
      "pairs": {
        "long": {
          "left": {
            "src": "assets/previews/04-long-left.webp", "fullSrc": "assets/results/04-long-left.webp",
            "width": 2816, "height": 1584
          },
          "right": {
            "src": "assets/previews/04-long-right.webp", "fullSrc": "assets/results/04-long-right.webp",
            "width": 2848, "height": 1600
          }
        },
        "cool": {
          "left": {
            "src": "assets/previews/04-cool-left.webp", "fullSrc": "assets/results/04-cool-left.webp",
            "width": 2816, "height": 1584
          },
          "right": {
            "src": "assets/previews/04-cool-right.webp", "fullSrc": "assets/results/04-cool-right.webp",
            "width": 2848, "height": 1600
          }
        },
        "daywarm": {
          "left": {
            "src": "assets/previews/04-daywarm-left.webp", "fullSrc": "assets/results/04-daywarm-left.webp",
            "width": 2816, "height": 1584
          },
          "right": {
            "src": "assets/previews/04-daywarm-right.webp", "fullSrc": "assets/results/04-daywarm-right.webp",
            "width": 2848, "height": 1600
          }
        },
        "night": {
          "left": {
            "src": "assets/previews/04-night-left.webp", "fullSrc": "assets/results/04-night-left.webp",
            "width": 2816, "height": 1584
          },
          "right": {
            "src": "assets/previews/04-night-right.webp", "fullSrc": "assets/results/04-night-right.webp",
            "width": 2848, "height": 1600
          }
        },
        "teal": {
          "left": {
            "src": "assets/previews/04-teal-left.webp", "fullSrc": "assets/results/04-teal-left.webp",
            "width": 2816, "height": 1584
          },
          "right": {
            "src": "assets/previews/04-teal-right.webp", "fullSrc": "assets/results/04-teal-right.webp",
            "width": 2848, "height": 1600
          }
        }
      }
    },
    {
      "id": "05", "name": "客厅6.jpg",
      "original": {
        "src": "assets/originals/05.jpg", "thumb": "assets/thumbs/05.webp",
        "width": 2560, "height": 1440
      },
      "pairs": {
        "long": {
          "left": {
            "src": "assets/previews/05-long-left.webp", "fullSrc": "assets/results/05-long-left.webp",
            "width": 2816, "height": 1584
          },
          "right": {
            "src": "assets/previews/05-long-right.webp", "fullSrc": "assets/results/05-long-right.webp",
            "width": 2848, "height": 1600
          }
        },
        "cool": {
          "left": {
            "src": "assets/previews/05-cool-left.webp", "fullSrc": "assets/results/05-cool-left.webp",
            "width": 2816, "height": 1584
          },
          "right": {
            "src": "assets/previews/05-cool-right.webp", "fullSrc": "assets/results/05-cool-right.webp",
            "width": 2848, "height": 1600
          }
        },
        "daywarm": {
          "left": {
            "src": "assets/previews/05-daywarm-left.webp", "fullSrc": "assets/results/05-daywarm-left.webp",
            "width": 2816, "height": 1584
          },
          "right": {
            "src": "assets/previews/05-daywarm-right.webp", "fullSrc": "assets/results/05-daywarm-right.webp",
            "width": 2848, "height": 1600
          }
        },
        "night": {
          "left": {
            "src": "assets/previews/05-night-left.webp", "fullSrc": "assets/results/05-night-left.webp",
            "width": 2816, "height": 1584
          },
          "right": {
            "src": "assets/previews/05-night-right.webp", "fullSrc": "assets/results/05-night-right.webp",
            "width": 2848, "height": 1600
          }
        },
        "teal": {
          "left": {
            "src": "assets/previews/05-teal-left.webp", "fullSrc": "assets/results/05-teal-left.webp",
            "width": 2816, "height": 1584
          },
          "right": {
            "src": "assets/previews/05-teal-right.webp", "fullSrc": "assets/results/05-teal-right.webp",
            "width": 2848, "height": 1600
          }
        }
      }
    },
    {
      "id": "06", "name": "书房.jpg",
      "original": {
        "src": "assets/originals/06.jpg", "thumb": "assets/thumbs/06.webp",
        "width": 1024, "height": 576
      },
      "pairs": {
        "long": {
          "left": {
            "src": "assets/previews/06-long-left.webp", "fullSrc": "assets/results/06-long-left.webp",
            "width": 2816, "height": 1584
          },
          "right": {
            "src": "assets/previews/06-long-right.webp", "fullSrc": "assets/results/06-long-right.webp",
            "width": 2848, "height": 1600
          }
        },
        "cool": {
          "left": {
            "src": "assets/previews/06-cool-left.webp", "fullSrc": "assets/results/06-cool-left.webp",
            "width": 2816, "height": 1584
          },
          "right": {
            "src": "assets/previews/06-cool-right.webp", "fullSrc": "assets/results/06-cool-right.webp",
            "width": 2848, "height": 1600
          }
        },
        "daywarm": {
          "left": {
            "src": "assets/previews/06-daywarm-left.webp", "fullSrc": "assets/results/06-daywarm-left.webp",
            "width": 2816, "height": 1584
          },
          "right": {
            "src": "assets/previews/06-daywarm-right.webp", "fullSrc": "assets/results/06-daywarm-right.webp",
            "width": 2848, "height": 1600
          }
        },
        "night": {
          "left": {
            "src": "assets/previews/06-night-left.webp", "fullSrc": "assets/results/06-night-left.webp",
            "width": 2816, "height": 1584
          },
          "right": {
            "src": "assets/previews/06-night-right.webp", "fullSrc": "assets/results/06-night-right.webp",
            "width": 2848, "height": 1600
          }
        },
        "teal": {
          "left": {
            "src": "assets/previews/06-teal-left.webp", "fullSrc": "assets/results/06-teal-left.webp",
            "width": 2816, "height": 1584
          },
          "right": {
            "src": "assets/previews/06-teal-right.webp", "fullSrc": "assets/results/06-teal-right.webp",
            "width": 2848, "height": 1600
          }
        }
      }
    },
    {
      "id": "07", "name": "卧室1.jpg",
      "original": {
        "src": "assets/originals/07.jpg", "thumb": "assets/thumbs/07.webp",
        "width": 2560, "height": 1440
      },
      "pairs": {
        "long": {
          "left": {
            "src": "assets/previews/07-long-left.webp", "fullSrc": "assets/results/07-long-left.webp",
            "width": 2816, "height": 1584
          },
          "right": {
            "src": "assets/previews/07-long-right.webp", "fullSrc": "assets/results/07-long-right.webp",
            "width": 2848, "height": 1600
          }
        },
        "cool": {
          "left": {
            "src": "assets/previews/07-cool-left.webp", "fullSrc": "assets/results/07-cool-left.webp",
            "width": 2816, "height": 1584
          },
          "right": {
            "src": "assets/previews/07-cool-right.webp", "fullSrc": "assets/results/07-cool-right.webp",
            "width": 2848, "height": 1600
          }
        },
        "daywarm": {
          "left": {
            "src": "assets/previews/07-daywarm-left.webp", "fullSrc": "assets/results/07-daywarm-left.webp",
            "width": 2816, "height": 1584
          },
          "right": {
            "src": "assets/previews/07-daywarm-right.webp", "fullSrc": "assets/results/07-daywarm-right.webp",
            "width": 2848, "height": 1600
          }
        },
        "night": {
          "left": {
            "src": "assets/previews/07-night-left.webp", "fullSrc": "assets/results/07-night-left.webp",
            "width": 2816, "height": 1584
          },
          "right": {
            "src": "assets/previews/07-night-right.webp", "fullSrc": "assets/results/07-night-right.webp",
            "width": 2848, "height": 1600
          }
        },
        "teal": {
          "left": {
            "src": "assets/previews/07-teal-left.webp", "fullSrc": "assets/results/07-teal-left.webp",
            "width": 2816, "height": 1584
          },
          "right": {
            "src": "assets/previews/07-teal-right.webp", "fullSrc": "assets/results/07-teal-right.webp",
            "width": 2848, "height": 1600
          }
        }
      }
    },
    {
      "id": "08", "name": "走廊.jpg",
      "original": {
        "src": "assets/originals/08.jpg", "thumb": "assets/thumbs/08.webp",
        "width": 3200, "height": 2400
      },
      "pairs": {
        "long": {
          "left": {
            "src": "assets/previews/08-long-left.webp", "fullSrc": "assets/results/08-long-left.webp",
            "width": 2368, "height": 1776
          },
          "right": {
            "src": "assets/previews/08-long-right.webp", "fullSrc": "assets/results/08-long-right.webp",
            "width": 2304, "height": 1728
          }
        },
        "cool": {
          "left": {
            "src": "assets/previews/08-cool-left.webp", "fullSrc": "assets/results/08-cool-left.webp",
            "width": 2368, "height": 1776
          },
          "right": {
            "src": "assets/previews/08-cool-right.webp", "fullSrc": "assets/results/08-cool-right.webp",
            "width": 2304, "height": 1728
          }
        },
        "daywarm": {
          "left": {
            "src": "assets/previews/08-daywarm-left.webp", "fullSrc": "assets/results/08-daywarm-left.webp",
            "width": 2368, "height": 1776
          },
          "right": {
            "src": "assets/previews/08-daywarm-right.webp", "fullSrc": "assets/results/08-daywarm-right.webp",
            "width": 2304, "height": 1728
          }
        },
        "night": {
          "left": {
            "src": "assets/previews/08-night-left.webp", "fullSrc": "assets/results/08-night-left.webp",
            "width": 2368, "height": 1776
          },
          "right": {
            "src": "assets/previews/08-night-right.webp", "fullSrc": "assets/results/08-night-right.webp",
            "width": 2304, "height": 1728
          }
        },
        "teal": {
          "left": {
            "src": "assets/previews/08-teal-left.webp", "fullSrc": "assets/results/08-teal-left.webp",
            "width": 2368, "height": 1776
          },
          "right": {
            "src": "assets/previews/08-teal-right.webp", "fullSrc": "assets/results/08-teal-right.webp",
            "width": 2304, "height": 1728
          }
        }
      }
    },
    {
      "id": "09", "name": "办公室.jpeg",
      "original": {
        "src": "assets/originals/09.jpg", "thumb": "assets/thumbs/09.webp",
        "width": 1280, "height": 720
      },
      "pairs": {
        "long": {
          "left": {
            "src": "assets/previews/09-long-left.webp", "fullSrc": "assets/results/09-long-left.webp",
            "width": 2816, "height": 1584
          },
          "right": {
            "src": "assets/previews/09-long-right.webp", "fullSrc": "assets/results/09-long-right.webp",
            "width": 2848, "height": 1600
          }
        },
        "cool": {
          "left": {
            "src": "assets/previews/09-cool-left.webp", "fullSrc": "assets/results/09-cool-left.webp",
            "width": 2816, "height": 1584
          },
          "right": {
            "src": "assets/previews/09-cool-right.webp", "fullSrc": "assets/results/09-cool-right.webp",
            "width": 2848, "height": 1600
          }
        },
        "daywarm": {
          "left": {
            "src": "assets/previews/09-daywarm-left.webp", "fullSrc": "assets/results/09-daywarm-left.webp",
            "width": 2816, "height": 1584
          },
          "right": {
            "src": "assets/previews/09-daywarm-right.webp", "fullSrc": "assets/results/09-daywarm-right.webp",
            "width": 2848, "height": 1600
          }
        },
        "night": {
          "left": {
            "src": "assets/previews/09-night-left.webp", "fullSrc": "assets/results/09-night-left.webp",
            "width": 2816, "height": 1584
          },
          "right": {
            "src": "assets/previews/09-night-right.webp", "fullSrc": "assets/results/09-night-right.webp",
            "width": 2848, "height": 1600
          }
        },
        "teal": {
          "left": {
            "src": "assets/previews/09-teal-left.webp", "fullSrc": "assets/results/09-teal-left.webp",
            "width": 2816, "height": 1584
          },
          "right": {
            "src": "assets/previews/09-teal-right.webp", "fullSrc": "assets/results/09-teal-right.webp",
            "width": 2848, "height": 1600
          }
        }
      }
    },
    {
      "id": "10", "name": "餐客厅.png",
      "original": {
        "src": "assets/originals/10.png", "thumb": "assets/thumbs/10.webp",
        "width": 2805, "height": 1593
      },
      "pairs": {
        "long": {
          "left": {
            "src": "assets/previews/10-long-left.webp", "fullSrc": "assets/results/10-long-left.webp",
            "width": 2816, "height": 1584
          },
          "right": {
            "src": "assets/previews/10-long-right.webp", "fullSrc": "assets/results/10-long-right.webp",
            "width": 2848, "height": 1600
          }
        },
        "cool": {
          "left": {
            "src": "assets/previews/10-cool-left.webp", "fullSrc": "assets/results/10-cool-left.webp",
            "width": 2816, "height": 1584
          },
          "right": {
            "src": "assets/previews/10-cool-right.webp", "fullSrc": "assets/results/10-cool-right.webp",
            "width": 2848, "height": 1600
          }
        },
        "daywarm": {
          "left": {
            "src": "assets/previews/10-daywarm-left.webp", "fullSrc": "assets/results/10-daywarm-left.webp",
            "width": 2816, "height": 1584
          },
          "right": {
            "src": "assets/previews/10-daywarm-right.webp", "fullSrc": "assets/results/10-daywarm-right.webp",
            "width": 2848, "height": 1600
          }
        },
        "night": {
          "left": {
            "src": "assets/previews/10-night-left.webp", "fullSrc": "assets/results/10-night-left.webp",
            "width": 2816, "height": 1584
          },
          "right": {
            "src": "assets/previews/10-night-right.webp", "fullSrc": "assets/results/10-night-right.webp",
            "width": 2848, "height": 1600
          }
        },
        "teal": {
          "left": {
            "src": "assets/previews/10-teal-left.webp", "fullSrc": "assets/results/10-teal-left.webp",
            "width": 2816, "height": 1584
          },
          "right": {
            "src": "assets/previews/10-teal-right.webp", "fullSrc": "assets/results/10-teal-right.webp",
            "width": 2848, "height": 1600
          }
        }
      }
    }
  ]
};
