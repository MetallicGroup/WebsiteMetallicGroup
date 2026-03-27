type NonRefundableAdvanceNoticeProps = {
  className?: string;
};

const noticeText =
  "Produsele sunt realizate exclusiv pe bază de comandă. Din acest motiv, avansul achitat pentru aceste produse nu este returnabil după plasarea comenzii, conform OUG 34/2014, Art. 16, litera C. Excepție: avansul poate fi returnat doar în cazul în care produsul prezintă defecte, este deteriorat sau nu corespunde specificațiilor din cauza noastră. În aceste situații, produsul poate fi înlocuit. După confirmarea comenzii, avansul nu se restituie, deoarece produsele nu sunt disponibile în stoc și sunt realizate special pentru fiecare client. Pentru orice problemă apărută, oferim suport printr-o procedură de retur și soluționare, însă avansul nu se rambursează.";

export default function NonRefundableAdvanceNotice({
  className = "",
}: NonRefundableAdvanceNoticeProps) {
  return (
    <section className={`py-8 bg-[#111111] ${className}`.trim()}>
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs leading-relaxed text-gray-400">
            <span className="text-mg-yellow font-semibold mr-1">*</span>
            {noticeText}
          </p>
        </div>
      </div>
    </section>
  );
}
