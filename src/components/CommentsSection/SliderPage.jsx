import after1 from "../../assets/cooking-after-3.webp";
import before1 from "../../assets/cooking-before-3.webp";
import after2 from "../../assets/fatigue-after-3.webp";
import before2 from "../../assets/fatigue-before-3.webp";
import after3 from "../../assets/food-after-3.webp";
import before3 from "../../assets/food-before-3.webp";
import { useOfferLink } from "../../hooks/useOfferLink";
import ImageSlider from "./ImageSlider";

export default function SliderPage() {
  const offerLink = useOfferLink();
  return (
    <div className="bg-[#F3F0E7] min-h-screen flex flex-col items-center">
      <h3 className="text-[32px] font-bold w-2xs text-center text-[#454545]">
        Bayangkan dirimu dalam versi paling sehat.
      </h3>
      <ImageSlider
        title="Masak cepat"
        subtitle="dan mudah"
        slides={[before1, after1]}
      />
      <ImageSlider
        title="Dengan energi"
        subtitle="lebih"
        slides={[before2, after2]}
      />
      <ImageSlider
        title="Kebiasaan yang"
        subtitle="lebih sehat!"
        slides={[before3, after3]}
      />

      {/* === Текстовий блок з картинки === */}
      <div className="max-w-2xl text-center px-6 py-12">
        <p className="text-lg font-semibold mb-4">Bayangkan…</p>
        <p className="text-lg font-semibold mb-4">
          Bangun dengan penuh energi, merasa bangga melihat diri sendiri di
          cermin, tanpa rasa lemas di siang hari, dan menikmati hidangan lezat
          yang selalu kamu nantikan.
        </p>
        <p className="text-lg font-semibold mb-4">
          Tanpa hitung-hitungan kalori, tanpa salad membosankan. Hanya pelajaran
          singkat tentang nutrisi dan resep cepat nan lezat yang sesuai dengan
          tujuanmu!
        </p>
        <p className="text-lg font-semibold mb-4">
          Dengan KawanFit, kamu akan belajar untuk:
        </p>
        <ul className="text-left inline-block font-semibold text-lg space-y-4 mb-6">
          <li>
            ✅ Menyiapkan menu untuk seminggu hanya dalam waktu kurang dari 30
            menit
          </li>
          <li>✅ Makan dengan nikmat dan merasa kenyang berjam-jam</li>
          <li>
            ✅ Membangun kebiasaan sehat yang benar-benar bertahan lama – bahkan
            di hari-hari sibuk atau saat liburan!
          </li>
        </ul>

        <p className="text-lg font-semibold mb-6">Dan yang terbaik?</p>
        <p className="text-lg font-semibold mb-8">
          Kamu juga bisa dibayar untuk berbagi pengetahuanmu.
        </p>

        <a href={offerLink}>
          <button className="bg-[#FF7E05] text-white font-semibold shadow-[0_4px_6px_rgba(0,0,0,0.3)] rounded-full px-8 py-3">
            Langganan <br /> sekarang juga
          </button>
        </a>
      </div>
    </div>
  );
}
