export default function PrivacyPage() {
    return (
        <div className="bg-white py-16">
            <div className="container mx-auto px-4 max-w-3xl">
                <h1 className="text-3xl font-bold text-slate-900 mb-8">プライバシーポリシー</h1>
                <div className="prose prose-slate max-w-none">
                    <p>
                        MR.Garage（以下「当店」）は、お客様の個人情報保護の重要性を認識し、適切に利用し、保護することが社会的責任であると考え、個人情報の保護に対して不断の努力を続けることをお約束いたします。
                    </p>

                    <h3>1. 個人情報の収集</h3>
                    <p>
                        当店は、適法かつ公正な手段により、業務遂行上必要な範囲内で個人情報を収集いたします。
                    </p>

                    <h3>2. 個人情報の利用目的</h3>
                    <p>
                        お預かりした個人情報は、以下の目的のために利用いたします。
                    </p>
                    <ul>
                        <li>自動車販売、買取、整備、修理、保険などに関する業務遂行のため</li>
                        <li>お問い合わせへの対応のため</li>
                        <li>サービス向上・改善のためのアンケート調査のため</li>
                    </ul>

                    <h3>3. 個人情報の第三者への提供</h3>
                    <p>
                        当店は、法令に定める場合を除き、個人情報を事前に本人の同意を得ることなく第三者に提供しません。
                    </p>

                    {/* ...(More standard privacy policy text)... */}

                    <p className="mt-8 text-sm text-slate-500">
                        制定日：2023年10月1日<br />
                        MR.Garage 代表 山田 太郎
                    </p>
                </div>
            </div>
        </div>
    );
}
