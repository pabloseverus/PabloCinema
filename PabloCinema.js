var WidgetMetadata = {
  "id": "pablo.cinema.rex",
  "title": "Pablo Cinema",
  "author": "Pablo Cinema",
  "description": "电影、剧集、导演与主题选映",
  "version": "2.0.0",
  "requiredVersion": "0.0.1",
  "modules": [
    {
      "title": "本周电影趋势",
      "functionName": "program0",
      "type": "video",
      "description": "本周电影趋势",
      "cacheDuration": 21600,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "数字发行 · 美国",
      "functionName": "program1",
      "type": "video",
      "description": "数字发行 · 美国",
      "cacheDuration": 21600,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "即将上映 · 美国",
      "functionName": "program2",
      "type": "video",
      "description": "即将上映 · 美国",
      "cacheDuration": 21600,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "Letterboxd · 想看",
      "functionName": "program3",
      "type": "video",
      "description": "Letterboxd · 想看",
      "cacheDuration": 3600,
      "params": [
        {
          "name": "username",
          "title": "Letterboxd 用户名",
          "type": "input",
          "value": "",
          "description": "仅填写公开用户名"
        },
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "Letterboxd · 本周热门",
      "functionName": "program4",
      "type": "video",
      "description": "Letterboxd · 本周热门",
      "cacheDuration": 21600,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "Letterboxd · 250",
      "functionName": "program5",
      "type": "video",
      "description": "Letterboxd · 250",
      "cacheDuration": 21600,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "本周剧集趋势",
      "functionName": "program6",
      "type": "video",
      "description": "本周剧集趋势",
      "cacheDuration": 21600,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "HBO",
      "functionName": "program7",
      "type": "video",
      "description": "HBO",
      "cacheDuration": 21600,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "Apple TV",
      "functionName": "program8",
      "type": "video",
      "description": "Apple TV",
      "cacheDuration": 21600,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "FX",
      "functionName": "program9",
      "type": "video",
      "description": "FX",
      "cacheDuration": 21600,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "Netflix",
      "functionName": "program10",
      "type": "video",
      "description": "Netflix",
      "cacheDuration": 21600,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "BBC One",
      "functionName": "program11",
      "type": "video",
      "description": "BBC One",
      "cacheDuration": 21600,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "高分限定剧",
      "functionName": "program12",
      "type": "video",
      "description": "高分限定剧",
      "cacheDuration": 21600,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "喜剧剧集",
      "functionName": "program13",
      "type": "video",
      "description": "喜剧剧集",
      "cacheDuration": 21600,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "A24",
      "functionName": "program14",
      "type": "video",
      "description": "A24",
      "cacheDuration": 21600,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "NEON",
      "functionName": "program15",
      "type": "video",
      "description": "NEON",
      "cacheDuration": 21600,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "MUBI 发行选映",
      "functionName": "selection16",
      "type": "video",
      "description": "MUBI 发行选映",
      "cacheDuration": 86400,
      "params": [
        {
          "name": "edition",
          "title": "选片版本",
          "type": "enumeration",
          "value": "202701",
          "enumOptions": [
            {
              "title": "一月",
              "value": "202701"
            }
          ]
        },
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "探照灯选映",
      "functionName": "program17",
      "type": "video",
      "description": "探照灯选映",
      "cacheDuration": 86400,
      "params": [
        {
          "name": "edition",
          "title": "片单",
          "type": "enumeration",
          "value": "curated14",
          "enumOptions": [
            {
              "title": "精选",
              "value": "curated14"
            }
          ]
        },
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "Focus Features",
      "functionName": "program18",
      "type": "video",
      "description": "Focus Features",
      "cacheDuration": 21600,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "打破第四堵墙",
      "functionName": "program19",
      "type": "video",
      "description": "打破第四堵墙",
      "cacheDuration": 86400,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "酷儿电影选映",
      "functionName": "selection20",
      "type": "video",
      "description": "酷儿电影选映",
      "cacheDuration": 86400,
      "params": [
        {
          "name": "edition",
          "title": "选片版本",
          "type": "enumeration",
          "value": "202701",
          "enumOptions": [
            {
              "title": "一月",
              "value": "202701"
            }
          ]
        },
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "都市孤独选映",
      "functionName": "selection21",
      "type": "video",
      "description": "都市孤独选映",
      "cacheDuration": 86400,
      "params": [
        {
          "name": "edition",
          "title": "选片版本",
          "type": "enumeration",
          "value": "202701",
          "enumOptions": [
            {
              "title": "一月",
              "value": "202701"
            }
          ]
        },
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "声音与空间",
      "functionName": "program22",
      "type": "video",
      "description": "声音与空间",
      "cacheDuration": 86400,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "女性视角",
      "functionName": "program23",
      "type": "video",
      "description": "女性视角",
      "cacheDuration": 86400,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "男性身体与欲望",
      "functionName": "program24",
      "type": "video",
      "description": "男性身体与欲望",
      "cacheDuration": 86400,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "慢电影",
      "functionName": "program25",
      "type": "video",
      "description": "慢电影",
      "cacheDuration": 86400,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "法国新极端主义",
      "functionName": "program26",
      "type": "video",
      "description": "法国新极端主义",
      "cacheDuration": 86400,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "作者恐怖",
      "functionName": "program27",
      "type": "video",
      "description": "作者恐怖",
      "cacheDuration": 86400,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "梦境与超现实",
      "functionName": "program28",
      "type": "video",
      "description": "梦境与超现实",
      "cacheDuration": 86400,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "戛纳 · 金棕榈",
      "functionName": "program29",
      "type": "video",
      "description": "戛纳 · 金棕榈",
      "cacheDuration": 86400,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "威尼斯 · 金狮",
      "functionName": "program30",
      "type": "video",
      "description": "威尼斯 · 金狮",
      "cacheDuration": 86400,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "柏林 · 金熊",
      "functionName": "program31",
      "type": "video",
      "description": "柏林 · 金熊",
      "cacheDuration": 86400,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "Criterion 经典",
      "functionName": "selection32",
      "type": "video",
      "description": "Criterion 经典",
      "cacheDuration": 86400,
      "params": [
        {
          "name": "edition",
          "title": "选片版本",
          "type": "enumeration",
          "value": "202701",
          "enumOptions": [
            {
              "title": "一月",
              "value": "202701"
            }
          ]
        },
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "视与听经典选映",
      "functionName": "selection33",
      "type": "video",
      "description": "视与听经典选映",
      "cacheDuration": 86400,
      "params": [
        {
          "name": "edition",
          "title": "片单",
          "type": "enumeration",
          "value": "curated14",
          "enumOptions": [
            {
              "title": "精选",
              "value": "curated14"
            }
          ]
        },
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "九十分钟以内",
      "functionName": "program34",
      "type": "video",
      "description": "九十分钟以内",
      "cacheDuration": 21600,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "导演 · 维伦纽瓦",
      "functionName": "program35",
      "type": "video",
      "description": "导演 · 维伦纽瓦",
      "cacheDuration": 21600,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "导演 · 卡隆",
      "functionName": "program36",
      "type": "video",
      "description": "导演 · 卡隆",
      "cacheDuration": 21600,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "导演 · 瓜达尼诺",
      "functionName": "program37",
      "type": "video",
      "description": "导演 · 瓜达尼诺",
      "cacheDuration": 21600,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "导演 · 肖恩·贝克",
      "functionName": "program38",
      "type": "video",
      "description": "导演 · 肖恩·贝克",
      "cacheDuration": 21600,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "导演 · 大卫·林奇",
      "functionName": "program39",
      "type": "video",
      "description": "导演 · 大卫·林奇",
      "cacheDuration": 21600,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "导演 · 阿里·艾斯特",
      "functionName": "program41",
      "type": "video",
      "description": "导演 · 阿里·艾斯特",
      "cacheDuration": 21600,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "导演 · 乔丹·皮尔",
      "functionName": "program42",
      "type": "video",
      "description": "导演 · 乔丹·皮尔",
      "cacheDuration": 21600,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "导演 · 安德森",
      "functionName": "program43",
      "type": "video",
      "description": "导演 · 安德森",
      "cacheDuration": 21600,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "导演 · 兰斯莫斯",
      "functionName": "program44",
      "type": "video",
      "description": "导演 · 兰斯莫斯",
      "cacheDuration": 21600,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "导演 · 哈内克",
      "functionName": "program45",
      "type": "video",
      "description": "导演 · 哈内克",
      "cacheDuration": 21600,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "导演 · 阿莫多瓦",
      "functionName": "program46",
      "type": "video",
      "description": "导演 · 阿莫多瓦",
      "cacheDuration": 21600,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "导演 · 诺兰",
      "functionName": "program47",
      "type": "video",
      "description": "导演 · 诺兰",
      "cacheDuration": 21600,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "导演 · 雷德利·斯科特",
      "functionName": "program48",
      "type": "video",
      "description": "导演 · 雷德利·斯科特",
      "cacheDuration": 21600,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "Janus Films 选映",
      "functionName": "program49",
      "type": "video",
      "description": "Janus Films 选映",
      "cacheDuration": 86400,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "Bleecker Street 选映",
      "functionName": "program50",
      "type": "video",
      "description": "Bleecker Street 选映",
      "cacheDuration": 86400,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "奥斯卡 · 最佳影片",
      "functionName": "program51",
      "type": "video",
      "description": "奥斯卡 · 最佳影片",
      "cacheDuration": 86400,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "金马获奖选映",
      "functionName": "program52",
      "type": "video",
      "description": "金马获奖选映",
      "cacheDuration": 86400,
      "params": [
        {
          "name": "edition",
          "title": "片单",
          "type": "enumeration",
          "value": "curated14",
          "enumOptions": [
            {
              "title": "精选",
              "value": "curated14"
            }
          ]
        },
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "多伦多 · 人民选择奖",
      "functionName": "program53",
      "type": "video",
      "description": "多伦多 · 人民选择奖",
      "cacheDuration": 86400,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "圣丹斯 · 美国剧情片评审团大奖",
      "functionName": "program54",
      "type": "video",
      "description": "圣丹斯 · 美国剧情片评审团大奖",
      "cacheDuration": 86400,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "修复经典",
      "functionName": "selection55",
      "type": "video",
      "description": "修复经典",
      "cacheDuration": 86400,
      "params": [
        {
          "name": "edition",
          "title": "选片版本",
          "type": "enumeration",
          "value": "202701",
          "enumOptions": [
            {
              "title": "一月",
              "value": "202701"
            }
          ]
        },
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "TSPDT 经典选映",
      "functionName": "program56",
      "type": "video",
      "description": "TSPDT 经典选映",
      "cacheDuration": 86400,
      "params": [
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    },
    {
      "title": "本周专题",
      "functionName": "selection57",
      "type": "video",
      "description": "本周专题",
      "cacheDuration": 21600,
      "params": [
        {
          "name": "edition",
          "title": "选片版本",
          "type": "enumeration",
          "value": "202701",
          "enumOptions": [
            {
              "title": "一月",
              "value": "202701"
            }
          ]
        },
        {
          "name": "page",
          "title": "页码",
          "type": "page",
          "startPage": 1
        }
      ]
    }
  ]
};
async function program0(p){return cinema(["trend"],p||{})}
async function program1(p){return cinema(["digital"],p||{})}
async function program2(p){return cinema(["soon"],p||{})}
async function program3(p){return cinema(["watch"],p||{})}
async function program4(p){return cinema(["lb", "films/popular/this/week"],p||{})}
async function program5(p){return cinema(["lb", "dave/list/official-top-250-narrative-feature-films"],p||{})}
async function program6(p){return cinema(["tv"],p||{})}
async function program7(p){return cinema(["network", 49],p||{})}
async function program8(p){return cinema(["network", 2552],p||{})}
async function program9(p){return cinema(["network", 88],p||{})}
async function program10(p){return cinema(["network", 213],p||{})}
async function program11(p){return cinema(["network", 4],p||{})}
async function program12(p){return cinema(["limited"],p||{})}
async function program13(p){return cinema(["comedy"],p||{})}
async function program14(p){return cinema(["studio", 41077],p||{})}
async function program15(p){return cinema(["studio", 90733],p||{})}
async function selection16(p){return cinema(["catalog", "selection16"],p||{})}
async function program17(p){return cinema(["catalog", "program17"],p||{})}
async function program18(p){return cinema(["studio", 10146],p||{})}
async function program19(p){return cinema(["catalog", "program19"],p||{})}
async function selection20(p){return cinema(["catalog", "selection20"],p||{})}
async function selection21(p){return cinema(["catalog", "selection21"],p||{})}
async function program22(p){return cinema(["catalog", "program22"],p||{})}
async function program23(p){return cinema(["catalog", "program23"],p||{})}
async function program24(p){return cinema(["catalog", "program24"],p||{})}
async function program25(p){return cinema(["catalog", "program25"],p||{})}
async function program26(p){return cinema(["catalog", "program26"],p||{})}
async function program27(p){return cinema(["catalog", "program27"],p||{})}
async function program28(p){return cinema(["catalog", "program28"],p||{})}
async function program29(p){return cinema(["catalog", "program29"],p||{})}
async function program30(p){return cinema(["catalog", "program30"],p||{})}
async function program31(p){return cinema(["catalog", "program31"],p||{})}
async function selection32(p){return cinema(["catalog", "selection32"],p||{})}
async function selection33(p){return cinema(["catalog", "selection33"],p||{})}
async function program34(p){return cinema(["short"],p||{})}
async function program35(p){return cinema(["director", "Denis Villeneuve"],p||{})}
async function program36(p){return cinema(["director", "Alfonso Cuarón"],p||{})}
async function program37(p){return cinema(["director", "Luca Guadagnino"],p||{})}
async function program38(p){return cinema(["director", "Sean Baker"],p||{})}
async function program39(p){return cinema(["director", "David Lynch"],p||{})}
async function program41(p){return cinema(["director", "Ari Aster"],p||{})}
async function program42(p){return cinema(["director", "Jordan Peele"],p||{})}
async function program43(p){return cinema(["director", "Paul Thomas Anderson"],p||{})}
async function program44(p){return cinema(["director", "Yorgos Lanthimos"],p||{})}
async function program45(p){return cinema(["director", "Michael Haneke"],p||{})}
async function program46(p){return cinema(["director", "Pedro Almodóvar"],p||{})}
async function program47(p){return cinema(["director", "Christopher Nolan"],p||{})}
async function program48(p){return cinema(["director", "Ridley Scott"],p||{})}
async function program49(p){return cinema(["catalog", "program49"],p||{})}
async function program50(p){return cinema(["catalog", "program50"],p||{})}
async function program51(p){return cinema(["catalog", "program51"],p||{})}
async function program52(p){return cinema(["catalog", "program52"],p||{})}
async function program53(p){return cinema(["catalog", "program53"],p||{})}
async function program54(p){return cinema(["catalog", "program54"],p||{})}
async function selection55(p){return cinema(["catalog", "selection55"],p||{})}
async function program56(p){return cinema(["catalog", "program56"],p||{})}
async function selection57(p){return cinema(["rotate"],p||{})}
const bundled={
  "selection16": {
    "title": "MUBI 发行选映",
    "films": [
      "The Substance:2024",
      "Decision to Leave:2022",
      "Fallen Leaves:2023",
      "Passages:2023",
      "The Worst Person in the World:2021",
      "Aftersun:2022",
      "Close:2022",
      "Priscilla:2023",
      "The Girl with the Needle:2024"
    ]
  },
  "program17": {
    "title": "探照灯选映",
    "films": [
      "Poor Things:2023",
      "The Banshees of Inisherin:2022",
      "All of Us Strangers:2023",
      "The Menu:2022",
      "Nomadland:2020",
      "The French Dispatch:2021",
      "A Complete Unknown:2024",
      "The Favourite:2018"
    ]
  },
  "program19": {
    "title": "打破第四堵墙",
    "films": [
      "Annie Hall:1977",
      "Ferris Bueller's Day Off:1986",
      "Funny Games:1997",
      "High Fidelity:2000",
      "The Big Short:2015",
      "Alfie:1966",
      "The Purple Rose of Cairo:1985",
      "Deadpool:2016",
      "Orlando:1992",
      "The Wolf of Wall Street:2013"
    ]
  },
  "selection20": {
    "title": "酷儿电影选映",
    "films": [
      "Brokeback Mountain:2005",
      "Weekend:2011",
      "Beau Travail:1999",
      "All of Us Strangers:2023",
      "Paris Is Burning:1990",
      "Moonlight:2016",
      "Portrait of a Lady on Fire:2019",
      "God's Own Country:2017",
      "Stranger by the Lake:2013",
      "Passages:2023",
      "Happy Together:1997"
    ]
  },
  "selection21": {
    "title": "都市孤独选映",
    "films": [
      "Lost in Translation:2003",
      "Her:2013",
      "Rebels of the Neon God:1992",
      "Taxi Driver:1976",
      "Millennium Mambo:2001",
      "The Hole:1998",
      "The Apartment:1960",
      "Oslo August 31st:2011",
      "Chungking Express:1994",
      "Fallen Angels:1995"
    ]
  },
  "program22": {
    "title": "声音与空间",
    "films": [
      "The Zone of Interest:2023",
      "Memoria:2021",
      "The Conversation:1974",
      "Blow Out:1981",
      "Sound of Metal:2019",
      "Under the Skin:2013",
      "Arrival:2016",
      "Berberian Sound Studio:2012"
    ]
  },
  "program23": {
    "title": "女性视角",
    "films": [
      "Cleo from 5 to 7:1962",
      "The Piano:1993",
      "The Lost Daughter:2021",
      "The Assistant:2019",
      "The Substance:2024",
      "Mustang:2015",
      "The Souvenir:2019",
      "Aftersun:2022"
    ]
  },
  "program24": {
    "title": "男性身体与欲望",
    "films": [
      "Beau Travail:1999",
      "Querelle:1982",
      "The Living End:1992",
      "Sauvage:2018",
      "God's Own Country:2017",
      "The Power of the Dog:2021",
      "Beach Rats:2017",
      "The Way He Looks:2014"
    ]
  },
  "program25": {
    "title": "慢电影",
    "films": [
      "Goodbye Dragon Inn:2003",
      "Still Life:2006",
      "Uncle Boonmee Who Can Recall His Past Lives:2010",
      "Sátántangó:1994",
      "Stalker:1979",
      "An Elephant Sitting Still:2018"
    ]
  },
  "program26": {
    "title": "法国新极端主义",
    "films": [
      "Trouble Every Day:2001",
      "Irreversible:2002",
      "Martyrs:2008",
      "Inside:2007",
      "High Tension:2003",
      "In My Skin:2002"
    ]
  },
  "program27": {
    "title": "作者恐怖",
    "films": [
      "Hereditary:2018",
      "Get Out:2017",
      "The Witch:2015",
      "Possession:1981",
      "Raw:2016",
      "Suspiria:2018",
      "The Lighthouse:2019",
      "It Follows:2014"
    ]
  },
  "program28": {
    "title": "梦境与超现实",
    "films": [
      "Mulholland Drive:2001",
      "Inland Empire:2006",
      "Persona:1966",
      "The Discreet Charm of the Bourgeoisie:1972",
      "Perfect Blue:1997",
      "The Holy Mountain:1973",
      "Last Year at Marienbad:1961"
    ]
  },
  "program29": {
    "title": "戛纳 · 金棕榈",
    "films": [
      "Anora:2024",
      "Anatomy of a Fall:2023",
      "Triangle of Sadness:2022",
      "Titane:2021",
      "Parasite:2019",
      "Shoplifters:2018",
      "The Square:2017",
      "Amour:2012"
    ]
  },
  "program30": {
    "title": "威尼斯 · 金狮",
    "films": [
      "The Room Next Door:2024",
      "Poor Things:2023",
      "All the Beauty and the Bloodshed:2022",
      "Happening:2021",
      "Nomadland:2020",
      "Joker:2019",
      "Roma:2018",
      "The Shape of Water:2017"
    ]
  },
  "program31": {
    "title": "柏林 · 金熊",
    "films": [
      "Dahomey:2024",
      "On the Adamant:2023",
      "Alcarràs:2022",
      "Bad Luck Banging or Loony Porn:2021",
      "There Is No Evil:2020",
      "Synonyms:2019",
      "Touch Me Not:2018",
      "Fire at Sea:2016"
    ]
  },
  "selection32": {
    "title": "Criterion 经典",
    "films": [
      "Wings of Desire:1987",
      "Paris Texas:1984",
      "Seven Samurai:1954",
      "The Red Shoes:1948",
      "The 400 Blows:1959",
      "The Seventh Seal:1957",
      "The Passion of Joan of Arc:1928",
      "The Night of the Hunter:1955",
      "In the Mood for Love:2000"
    ]
  },
  "selection33": {
    "title": "视与听经典选映",
    "films": [
      "Jeanne Dielman:1975",
      "Vertigo:1958",
      "Citizen Kane:1941",
      "Tokyo Story:1953",
      "2001 A Space Odyssey:1968",
      "Beau Travail:1999",
      "Mulholland Drive:2001",
      "Man with a Movie Camera:1929",
      "Singin' in the Rain:1952",
      "In the Mood for Love:2000"
    ]
  },
  "program49": {
    "title": "Janus Films 选映",
    "films": [
      "Seven Samurai:1954",
      "The Seventh Seal:1957",
      "Persona:1966",
      "Tokyo Story:1953",
      "Stalker:1979",
      "The 400 Blows:1959"
    ]
  },
  "program50": {
    "title": "Bleecker Street 选映",
    "films": [
      "Captain Fantastic:2016",
      "Leave No Trace:2018",
      "Logan Lucky:2017",
      "The Assistant:2019",
      "The Art of Self-Defense:2019",
      "Colette:2018"
    ]
  },
  "program51": {
    "title": "奥斯卡 · 最佳影片",
    "films": [
      "Anora:2024",
      "Oppenheimer:2023",
      "Everything Everywhere All at Once:2022",
      "CODA:2021",
      "Nomadland:2020",
      "Parasite:2019",
      "Green Book:2018",
      "Moonlight:2016"
    ]
  },
  "program52": {
    "title": "金马获奖选映",
    "films": [
      "A Sun:2019",
      "The Bold the Corrupt and the Beautiful:2017",
      "The Assassin:2015",
      "Ilo Ilo:2013",
      "An Elephant Sitting Still:2018",
      "The Warlords:2007"
    ]
  },
  "program53": {
    "title": "多伦多 · 人民选择奖",
    "films": [
      "The Life of Chuck:2024",
      "American Fiction:2023",
      "The Fabelmans:2022",
      "Belfast:2021",
      "Nomadland:2020",
      "Jojo Rabbit:2019",
      "Green Book:2018"
    ]
  },
  "program54": {
    "title": "圣丹斯 · 美国剧情片评审团大奖",
    "films": [
      "CODA:2021",
      "Minari:2020",
      "Clemency:2019",
      "The Miseducation of Cameron Post:2018",
      "I Don't Feel at Home in This World Anymore:2017",
      "Whiplash:2014"
    ]
  },
  "selection55": {
    "title": "修复经典",
    "films": [
      "The Red Shoes:1948",
      "Metropolis:1927",
      "Pather Panchali:1955",
      "The Leopard:1963",
      "The Third Man:1949",
      "Lawrence of Arabia:1962",
      "In the Mood for Love:2000"
    ]
  },
  "program56": {
    "title": "TSPDT 经典选映",
    "films": [
      "Citizen Kane:1941",
      "Vertigo:1958",
      "Tokyo Story:1953",
      "The Rules of the Game:1939",
      "8½:1963",
      "2001 A Space Odyssey:1968",
      "The Searchers:1956",
      "Sunrise:1927"
    ]
  }
};

let pendingCatalog,validUntil=0;
async function loadCatalog(){
 if(pendingCatalog&&Date.now()<validUntil)return pendingCatalog;
 validUntil=Date.now()+3600000;
 pendingCatalog=(async()=>{
  try{
   const raw=(await Widget.http.get("https://raw.githubusercontent.com/pabloseverus/PabloCinema/main/collections.json",{timeout:6000})).data;
   const data=typeof raw==='string'?JSON.parse(raw):raw;
   const merged=Object.assign({},bundled);
   for(const k of Object.keys(bundled)){
    const f=data[k]&&data[k].films;
    if(Array.isArray(f)&&f.length&&f.length<=500&&f.every(n=>typeof n==='string'&&n.length<200&&/:\d{4}$/.test(n)))merged[k]={films:Array.from(new Set(f))};
   }
   return merged;
  }catch(e){validUntil=Date.now()+300000;return bundled}
 })();
 return pendingCatalog
}
async function cinema([mode,value],p){
 const page=Math.max(1,Math.floor(Number(p.page)||1));
 if(mode==='watch'){
  const user=String(p.username||'').trim();
  if(!/^[a-zA-Z0-9_-]{1,50}$/.test(user))return [];
  return runProgram(['lb',user+'/watchlist'],page)
 }
 if(mode==='catalog'||mode==='rotate'){
  const c=await loadCatalog(),keys=Object.keys(bundled);
  const key=mode==='catalog'?value:keys[Math.floor((Date.now()+259200000)/604800000)%keys.length];
  const films=c[key].films.slice((page-1)*18,page*18);
  return films.length?runProgram(['list',films],1):[]
 }
 return runProgram([mode,value],page)
}
async function fetchCinema(path,data){
 const result=await Widget.tmdb.get('/'+path,{params:Object.assign({language:'zh-CN'},data||{})});
 return result.data||result
}
async function selectMovies(names){
 const films=[];
 for(let i=0;i<names.length;i+=4){
 const batch=await Promise.all(names.slice(i,i+4).map(async name=>{
 try{const pins={'A Sun:2019':622951,'Jeanne Dielman:1975':44012,'The Assassin:2015':253450,'The Apartment:1960':284,'The Father:2020':600354,'The Piano:1993':713,'The Conversation:1974':592};if(pins[name])return await fetchCinema('movie/'+pins[name]);const [query,year]=name.split(':');return (await fetchCinema('search/movie',{query,primary_release_year:year})).results[0]}catch(e){return null}
 }));films.push(...batch.filter(Boolean))
 }
 return films
}
async function runProgram([mode,value],page){
 let media=['tv','network','limited','comedy'].includes(mode)?'tv':'movie';
 const day=d=>new Date(Date.now()+86400000*d).toISOString().slice(0,10);
 let path='discover/'+media,params={page,sort_by:'popularity.desc'},list;
 if(mode==='weekly'){if(page>1)return [];list=await selectMovies(value[Math.floor((Date.now()+259200000)/604800000)%value.length])}
 if(mode==='list'){if(page>1)return [];list=await selectMovies(value)}
 if(mode==='director'){
 if(page>1)return [];
 const people=(await fetchCinema('search/person',{query:value})).results;
 const person=people.find(a=>a.known_for_department==='Directing')||people[0];
 if(!person)return [];
 list=(await fetchCinema('person/'+person.id+'/movie_credits')).crew.filter(x=>x.job==='Director').sort((a,b)=>b.vote_count-a.vote_count)
 }
 if(mode==='lb'){
 const slice=(page-1)%4;page=Math.ceil(page/4);
 const html=String((await Widget.http.get('https://letterboxd.com/'+value+'/'+(page===1?'':'page/'+page+'/'))).data);
 const names=[];let m;const pattern=/data-item-name="([^"]+?)\s*\((\d{4})\)"/g;
 while((m=pattern.exec(html))&&names.length<72)names.push(m[1].replace(/&amp;/g,'&').replace(/&#39;/g,"'").replace(/:/g,' ')+':'+m[2]);
 list=await selectMovies(names.slice(slice*18,slice*18+18))
 }
 
 if(mode==='trend'||mode==='tv')path='trending/'+media+'/week';
 if(mode==='network')params.with_networks=String(value);
 if(mode==='studio')params.with_companies=String(value);
 if(mode==='limited')Object.assign(params,{with_type:'2',sort_by:'vote_average.desc','vote_count.gte':250});
 if(mode==='comedy')params.with_genres='35';
 if(mode==='short')Object.assign(params,{'with_runtime.gte':60,'with_runtime.lte':89,'vote_count.gte':300,sort_by:'vote_average.desc'});
 if(mode==='soon')Object.assign(params,{region:'US',with_release_type:'2|3','release_date.gte':day(1),'release_date.lte':day(90)});
 if(mode==='digital')Object.assign(params,{region:'US',with_release_type:'4','release_date.gte':day(-45),'release_date.lte':day(0)});
 if(!list)list=(await fetchCinema(path,params)).results||[];
 const seen=new Set();
 return list.filter(x=>x&&x.poster_path&&!seen.has(x.id)&&seen.add(x.id)).map(x=>({id:String(x.id),tmdbId:x.id,type:'tmdb',mediaType:media,title:x.title||x.name,originalTitle:x.original_title||x.original_name,posterPath:x.poster_path,backdropPath:x.backdrop_path,releaseDate:x.release_date||x.first_air_date,rating:x.vote_average,description:x.overview||''}))
}
