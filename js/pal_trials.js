const pal_trial_ls = [
    {
        "title": "第 1 回合 - 学习阶段",
        "desc": "请记住每个图形的出现位置",
        "sti": {
            "top-left": "imgs/pal1.png",
            "right": "imgs/pal2.png",
            "left": "imgs/pal3.png",
            "top": "imgs/pal4.png",
            "bottom": "imgs/pal5.png",
            "top-right": "imgs/pal6.png",
            "ctrl": "imgs/ctrl.png"
        },
        "rnds": [
            {
                "block": "1",
                "lrn_ord": ["top-left", "right", "left", "top", "bottom", "top-right"],
                "ret_ord": ["right", "top", "left", "top-right", "top-left", "bottom"],
                "msg": "再次学习"
            },
            {
                "block": "1_1",
                "lrn_ord": ["top-right", "bottom", "top-left", "top", "right", "left"],
                "ret_ord": ["bottom", "right", "top-left", "top", "left", "top-right"],
                "msg": "再次学习"
            },
            {
                "block": "1_2",
                "lrn_ord": ["right", "top-left", "top-right", "left", "bottom", "top"],
                "ret_ord": ["top-left", "top-right", "bottom", "left", "right", "top"],
                "msg": "进入控制阶段"
            }
        ],
        "ctrl": {
            "block": "control_1",
            "lrn": {
                "title": "控制阶段 - 学习",
                "desc": "请记住图形出现的位置及顺序"
            },
            "ret": {
                "title": "控制阶段 - 回忆",
                "desc": "请按照图形出现的顺序点击位置"
            },
            "ord": ["right", "top", "top-left", "bottom-right", "top-right", "bottom"]
        }
    },
    {
        "title": "第 2 回合 - 学习阶段",
        "desc": "请记住每个图形的出现位置",
        "sti": {
            "top": "imgs/pal7.png",
            "right": "imgs/pal8.png",
            "left": "imgs/pal9.png",
            "bottom": "imgs/pal10.png",
            "top-right": "imgs/pal11.png",
            "top-left": "imgs/pal12.png",
            "ctrl": "imgs/ctrl.png"
        },
        "rnds": [
            {
                "block": "2",
                "lrn_ord": ["top", "right", "left", "bottom", "top-right", "top-left"],
                "ret_ord": ["right", "top-right", "top-left", "bottom", "top", "left"],
                "msg": "再次学习"
            },
            {
                "block": "2_1",
                "lrn_ord": ["top-right", "left", "top-left", "top", "right", "bottom"],
                "ret_ord": ["top", "right", "bottom", "top-left", "top-right", "left"],
                "msg": "再次学习"
            },
            {
                "block": "2_2",
                "lrn_ord": ["top-left", "top-right", "top", "right", "left", "bottom"],
                "ret_ord": ["bottom", "left", "top-right", "right", "top", "top-left"],
                "msg": "进入控制阶段"
            }
        ],
        "ctrl": {
            "block": "control_2",
            "lrn": {
                "title": "控制阶段 - 学习",
                "desc": "请记住图形出现的位置及顺序"
            },
            "ret": {
                "title": "控制阶段 - 回忆",
                "desc": "请按照图形出现的顺序点击位置"
            },
            "ord": ["right", "top", "top-left", "bottom-right", "top-right", "bottom"]
        }
    },
    {
        "title": "第 3 回合 - 学习阶段",
        "desc": "请记住每个图形的出现位置",
        "sti": {
            "top": "imgs/pal13.png",
            "top-left": "imgs/pal14.png",
            "right": "imgs/pal15.png",
            "top-right": "imgs/pal16.png",
            "left": "imgs/pal17.png",
            "bottom": "imgs/pal18.png",
            "ctrl": "imgs/ctrl.png"
        },
        "rnds": [
            {
                "block": "3",
                "lrn_ord": ["top", "top-left", "right", "top-right", "left", "bottom"],
                "ret_ord": ["top", "right", "top-right", "bottom", "top-left", "left"],
                "msg": "再次学习"
            },
            {
                "block": "3_1",
                "lrn_ord": ["top-left", "bottom", "right", "top", "top-right", "left"],
                "ret_ord": ["top-right", "top", "left", "top-left", "right", "bottom"],
                "msg": "再次学习"
            },
            {
                "block": "3_2",
                "lrn_ord": ["right", "top", "left", "top-left", "top-right", "bottom"],
                "ret_ord": ["top-right", "bottom", "top-left", "right", "left", "top"],
                "msg": "进入控制阶段"
            }
        ],
        "ctrl": {
            "block": "control_3",
            "lrn": {
                "title": "控制阶段 - 学习",
                "desc": "请记住图形出现的位置及顺序"
            },
            "ret": {
                "title": "控制阶段 - 回忆",
                "desc": "请按照图形出现的顺序点击位置"
            },
            "ord": ["right", "top", "top-left", "bottom-right", "top-right", "bottom"]
        }
    },
    {
        "title": "第 4 回合 - 学习阶段",
        "desc": "请记住每个图形的出现位置",
        "sti": {
            "bottom": "imgs/pal19.png",
            "top-right": "imgs/pal20.png",
            "top": "imgs/pal21.png",
            "top-left": "imgs/pal22.png",
            "right": "imgs/pal23.png",
            "left": "imgs/pal24.png",
            "ctrl": "imgs/ctrl.png"
        },
        "rnds": [
            {
                "block": "4",
                "lrn_ord": ["bottom", "top-right", "top", "top-left", "right", "left"],
                "ret_ord": ["right", "bottom", "top-left", "left", "top-right", "top"],
                "msg": "再次学习"
            },
            {
                "block": "4_1",
                "lrn_ord": ["top-left", "top-right", "bottom", "top", "right", "left"],
                "ret_ord": ["bottom", "top-left", "top-right", "left", "top", "right"],
                "msg": "再次学习"
            },
            {
                "block": "4_2",
                "lrn_ord": ["top-right", "left", "top-left", "bottom", "top", "right"],
                "ret_ord": ["left", "top", "right", "bottom", "top-left", "top-right"],
                "msg": "进入控制阶段"
            }
        ],
        "ctrl": {
            "block": "control_4",
            "lrn": {
                "title": "控制阶段 - 学习",
                "desc": "请记住图形出现的位置及顺序"
            },
            "ret": {
                "title": "控制阶段 - 回忆",
                "desc": "请按照图形出现的顺序点击位置"
            },
            "ord": ["right", "top", "top-left", "bottom-right", "top-right", "bottom"]
        }
    },
    {
        "title": "第 5 回合 - 学习阶段",
        "desc": "请记住每个图形的出现位置",
        "sti": {
            "top-right": "imgs/pal25.png",
            "top": "imgs/pal26.png",
            "right": "imgs/pal27.png",
            "left": "imgs/pal28.png",
            "top-left": "imgs/pal29.png",
            "bottom": "imgs/pal30.png",
            "ctrl": "imgs/ctrl.png"
        },
        "rnds": [
            {
                "block": "5",
                "lrn_ord": ["top-right", "top", "right", "left", "top-left", "bottom"],
                "ret_ord": ["top", "top-left", "top-right", "bottom", "left", "right"],
                "msg": "再次学习"
            },
            {
                "block": "5_1",
                "lrn_ord": ["top-right", "top-left", "top", "left", "bottom", "right"],
                "ret_ord": ["top-left", "right", "top-right", "left", "bottom", "top"],
                "msg": "再次学习"
            },
            {
                "block": "5_2",
                "lrn_ord": ["left", "top-right", "right", "bottom", "top", "top-left"],
                "ret_ord": ["top-left", "top-right", "bottom", "left", "top", "right"],
                "msg": "进入控制阶段"
            }
        ],
        "ctrl": {
            "block": "control_5",
            "lrn": {
                "title": "控制阶段 - 学习",
                "desc": "请记住图形出现的位置及顺序"
            },
            "ret": {
                "title": "控制阶段 - 回忆",
                "desc": "请按照图形出现的顺序点击位置"
            },
            "ord": ["right", "top", "top-left", "bottom-right", "top-right", "bottom"]
        }
    },
    {
        "title": "第 6 回合 - 学习阶段",
        "desc": "请记住每个图形的出现位置",
        "sti": {
            "right": "imgs/pal31.png",
            "left": "imgs/pal32.png",
            "top-right": "imgs/pal33.png",
            "top-left": "imgs/pal34.png",
            "top": "imgs/pal35.png",
            "bottom": "imgs/pal36.png",
            "ctrl": "imgs/ctrl.png"
        },
        "rnds": [
            {
                "block": "6",
                "lrn_ord": ["right", "left", "top-right", "top-left", "top", "bottom"],
                "ret_ord": ["left", "top-left", "right", "top-right", "bottom", "top"],
                "msg": "再次学习"
            },
            {
                "block": "6_1",
                "lrn_ord": ["top-left", "top-right", "bottom", "right", "top", "left"],
                "ret_ord": ["bottom", "right", "top-left", "left", "top", "top-right"],
                "msg": "再次学习"
            },
            {
                "block": "6_2",
                "lrn_ord": ["right", "top", "top-right", "bottom", "top-left", "left"],
                "ret_ord": ["top-right", "top", "right", "top-left", "left", "bottom"],
                "msg": "进入控制阶段"
            }
        ],
        "ctrl": {
            "block": "control_6",
            "lrn": {
                "title": "控制阶段 - 学习",
                "desc": "请记住图形出现的位置及顺序"
            },
            "ret": {
                "title": "控制阶段 - 回忆",
                "desc": "请按照图形出现的顺序点击位置"
            },
            "ord": ["right", "top", "top-left", "bottom-right", "top-right", "bottom"]
        }
    }
];
