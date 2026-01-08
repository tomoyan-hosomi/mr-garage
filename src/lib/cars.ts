export type Car = {
    id: string;
    name: string;
    price: number;
    year: number;
    mileage: string;
    image: string;
    tags: string[];
    description: string;
    features: string[];
    specs: {
        displacement: string;
        fuel: string;
        color: string;
        mission: string;
    }
};

export const cars: Car[] = [
    {
        id: "1",
        name: "トヨタ プリウス Sツーリング",
        price: 188.0,
        year: 2020,
        mileage: "3.5万km",
        image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        tags: ["ハイブリッド", "禁煙車", "車検付"],
        description: "燃費性能と走行性能を両立したプリウスのSツーリングセレクションです。非常に綺麗な状態で、内装も清潔に保たれています。ナビ、バックカメラ、ETC完備。",
        features: ["純正ナビ", "バックカメラ", "ETC", "LEDヘッドライト", "オートクルーズ", "シートヒーター"],
        specs: {
            displacement: "1800cc",
            fuel: "ガソリン(ハイブリッド)",
            color: "パールホワイト",
            mission: "CVT"
        }
    },
    {
        id: "2",
        name: "ホンダ N-BOX カスタム L",
        price: 145.0,
        year: 2021,
        mileage: "1.2万km",
        image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        tags: ["軽自動車", "スライドドア", "未使用車クラス"],
        description: "大人気のN-BOXカスタム。広々とした室内空間と充実の安全装備Honda SENSINGを搭載。ファミリーにもおすすめの一台です。",
        features: ["両側パワースライドドア", "Honda SENSING", "純正ナビ", "スマートキー", "アルミホイール"],
        specs: {
            displacement: "660cc",
            fuel: "ガソリン",
            color: "クリスタルブラック",
            mission: "CVT"
        }
    },
    {
        id: "3",
        name: "マツダ CX-5 XD L Package",
        price: 268.0,
        year: 2019,
        mileage: "4.8万km",
        image: "https://images.unsplash.com/photo-1541443131876-44b03de10aa0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        tags: ["SUV", "ディーゼル", "レザーシート"],
        description: "力強い走りと優れた燃費性能を誇るクリーンディーゼルエンジン搭載。上質なレザーシートを採用したL Packageで快適なドライブを。",
        features: ["レザーシート", "360度モニター", "BOSEサウンド", "パワーバックドア", "レーダークルーズ"],
        specs: {
            displacement: "2200cc",
            fuel: "軽油",
            color: "ソウルレッド",
            mission: "AT"
        }
    },
    {
        id: "4",
        name: "スズキ ジムニー シエラ JC",
        price: 240.0,
        year: 2022,
        mileage: "0.5万km",
        image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        tags: ["4WD", "SUV", "人気車"],
        description: "本格オフローダーとして不動の人気を誇るジムニーシエラ。街乗りからアウトドアまで幅広く活躍します。納車待ち必至のモデルが即納可能です。",
        features: ["LEDヘッドライト", "クルーズコントロール", "シートヒーター", "スマートキー", "純正アルミ"],
        specs: {
            displacement: "1500cc",
            fuel: "ガソリン",
            color: "ジャングルグリーン",
            mission: "AT"
        }
    },
    {
        id: "5",
        name: "日産 セレナ e-POWER ハイウェイスターV",
        price: 310.0,
        year: 2021,
        mileage: "2.5万km",
        image: "https://images.unsplash.com/photo-1542362567-b07e54358753?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        tags: ["ミニバン", "ハイブリッド", "ファミリー"],
        description: "100%モータードライブのなめらかな走りと静粛性。家族みんなが快適に過ごせる広々空間と安全装備が魅力です。",
        features: ["プロパイロット", "ハンズフリーオートスライドドア", "アラウンドビューモニター", "後席モニター"],
        specs: {
            displacement: "1200cc+モーター",
            fuel: "ガソリン(ハイブリッド)",
            color: "ダイヤモンドブラック",
            mission: "AT"
        }
    }
];
