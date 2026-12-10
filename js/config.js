const labt_config = {
    "common": {
        "acc_thr": 2.0/3.0,
        "win_len": 10,
        "apr": {
            "min": 2000,
            "max": 10000
        },
        "dur": {
            "word": 1000,
            "fix": 2000,
            "ord": 2000,
            "rsp_limit": 8000
        }
    },
    "younger": {
        "init_apr": 4000,
        "apr_adj": {
            "above_thr": -400,
            "below_thr": 600
        }
    },
    "older": {
        "init_apr": 7000,
        "apr_adj": {
            "above_thr": -500,
            "below_thr": 800
        }
    }
}
const nback_config = {
    "dur": {
        "fix": 1000,
        "gray": 1500,
        "pause": 1000,
        "rsp_limit": 1800
    }
};
const pal_config = {
    "dur": {
        "msg": 4000,
        "enc": 1000,
        "fb": 1000,
        "fix": 1000,
        "pause": 1000,
        "rsp_limit": 5000
    }
}