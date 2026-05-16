import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { BatteryCharging, Zap, ShieldCheck, Leaf, Gauge, Timer, Route as RouteIcon } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";
import heroImg from "../assets/hero-byd.jpg";
import imgSeal from "../assets/byd-seal.jpg";
import imgAtto3 from "../assets/byd-atto3.jpg";
import imgDolphin from "../assets/byd-dolphin.jpg";
import imgHan from "../assets/byd-han.jpg";
import imgTang from "../assets/byd-tang.jpg";
import imgSeagull from "../assets/byd-seagull.jpg";
import bydLogo from "../assets/byd.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "BYD Indonesia - Dealer Resmi Mobil Listrik BYD | Test Drive & Harga Terbaik" },
      {
        name: "description",
        content:
          "Beli mobil listrik BYD terbaik di Indonesia. Dapatkan harga terbaik BYD Seal, Atto 3, Dolphin, Han, Tang, dan Seagull. Hubungi dealer resmi kami sekarang.",
      },
      {
        name: "keywords",
        content:
          "BYD Indonesia, mobil listrik BYD, harga BYD 2024, BYD Seal, BYD Atto 3, dealer BYD, kendaraan listrik Indonesia",
      },
      { property: "og:type", content: "website" },
      { property: "og:title", content: "BYD Indonesia - Dealer Resmi Mobil Listrik BYD" },
      {
        property: "og:description",
        content:
          "Dealer resmi BYD Indonesia. Lineup lengkap Seal, Atto 3, Dolphin, Han, Tang, Seagull dengan harga terbaik.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "AutoDealer",
          name: "BYD Indonesia Dealer Resmi",
          description: "Dealer resmi kendaraan listrik BYD di Indonesia",
          telephone: "+6281234567890",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Jl. Sudirman No. 1",
            addressLocality: "Jakarta",
            addressCountry: "ID",
          },
          brand: { "@type": "Brand", name: "BYD" },
        }),
      },
    ],
  }),
  component: Index,
});

const WA_NUMBER = "6281234567890";
const waLink = (model: string) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
    `Halo, saya tertarik dengan BYD ${model} dan ingin informasi lebih lanjut.`,
  )}`;

type Car = {
  model: string;
  category: string;
  tagline: string;
  price: string;
  range: string;
  accel: string;
  power: string;
  image: string;
};

const cars: Car[] = [
  {
    model: "Seal",
    category: "Sport Sedan",
    tagline: "Performa elektrik dengan desain coupé aerodinamis.",
    price: "Rp 629.000.000",
    range: "650 km",
    accel: "3,8 dtk",
    power: "390 kW",
    image: imgSeal,
  },
  {
    model: "Atto 3",
    category: "Compact SUV",
    tagline: "SUV keluarga modern dengan ruang lapang dan teknologi pintar.",
    price: "Rp 529.000.000",
    range: "480 km",
    accel: "7,3 dtk",
    power: "150 kW",
    image: imgAtto3,
  },
  {
    model: "Dolphin",
    category: "Urban Hatchback",
    tagline: "Hatchback efisien yang lincah untuk mobilitas kota.",
    price: "Rp 398.000.000",
    range: "405 km",
    accel: "7,0 dtk",
    power: "130 kW",
    image: imgDolphin,
  },
  {
    model: "Han",
    category: "Luxury Sedan",
    tagline: "Sedan eksekutif premium dengan kenyamanan kelas atas.",
    price: "Rp 1.069.000.000",
    range: "605 km",
    accel: "3,9 dtk",
    power: "380 kW",
    image: imgHan,
  },
  {
    model: "Tang",
    category: "7-Seater SUV",
    tagline: "SUV bertenaga untuk perjalanan keluarga jarak jauh.",
    price: "Rp 999.000.000",
    range: "550 km",
    accel: "4,6 dtk",
    power: "380 kW",
    image: imgTang,
  },
  {
    model: "Seagull",
    category: "City EV",
    tagline: "Mobil listrik kompak yang terjangkau untuk harian.",
    price: "Rp 299.000.000",
    range: "305 km",
    accel: "—",
    power: "55 kW",
    image: imgSeagull,
  },
];

const faqs = [
  {
    q: "Berapa minimal DP untuk membeli mobil BYD?",
    a: "DP mulai dari 20% dari harga OTR, dengan beragam program promo TDP rendah mulai Rp 50 juta untuk model tertentu. Hubungi tim kami via WhatsApp untuk simulasi terbaru sesuai unit pilihan Anda.",
  },
  {
    q: "Apa saja skema kredit yang tersedia?",
    a: "Kami bekerja sama dengan multifinance dan bank terpercaya seperti BCA Finance, Mandiri Utama Finance, dan Adira. Tenor tersedia dari 1 hingga 6 tahun dengan suku bunga kompetitif serta opsi balloon payment.",
  },
  {
    q: "Bagaimana garansi mobil dan baterai BYD?",
    a: "BYD memberikan garansi kendaraan 6 tahun atau 150.000 km dan garansi baterai Blade hingga 8 tahun atau 160.000 km. Garansi mencakup komponen utama drivetrain dan sistem elektrik.",
  },
  {
    q: "Berapa lama waktu pengiriman setelah pemesanan?",
    a: "Estimasi pengiriman 2–4 minggu untuk unit ready stock. Untuk indent, waktu pengiriman 6–10 minggu tergantung warna dan varian. Kami juga melayani pengiriman ke seluruh Indonesia.",
  },
  {
    q: "Apakah tersedia fasilitas test drive sebelum membeli?",
    a: "Tentu. Anda dapat menjadwalkan test drive gratis di showroom kami. Cukup hubungi kami via WhatsApp untuk reservasi slot sesuai unit dan waktu yang diinginkan.",
  },
  {
    q: "Bagaimana dengan layanan purna jual dan pengisian daya?",
    a: "Kami menyediakan jaringan service resmi di kota-kota besar, pengisian daya rumah (home charging) gratis untuk pembelian baru, serta akses ke jaringan SPKLU mitra BYD di seluruh Indonesia.",
  },
];

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-md py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#beranda">
          <img src={bydLogo} alt="BYD" className="h-12 w-auto rounded-full"/>
        </a>
        <nav
          className={`hidden md:flex gap-8 font-display font-semibold text-byd-black transition-all duration-300 ${
            scrolled ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2 pointer-events-none"
          }`}
        >
          {[
            ["Beranda", "#beranda"],
            ["Produk", "#produk"],
            ["Keunggulan", "#tentang"],
            ["FAQ", "#faq"],
            ["Kontak", "#kontak"],
          ].map(([label, href]) => (
            <a key={href} href={href} className="hover:text-byd-blue transition-colors">
              {label}
            </a>
          ))}
        </nav>
        <a
          href={waLink("untuk Test Drive")}
          target="_blank"
          rel="noopener noreferrer"
          className={`bg-byd-blue hover:bg-byd-blue-deep text-white font-display font-semibold px-5 py-2.5 rounded-md transition-all text-sm ${
            scrolled ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        >
          Test Drive
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="beranda" className="relative min-h-screen flex items-end overflow-hidden">
      <img
        src={heroImg}
        alt="BYD electric vehicle"
        width={1920}
        height={1080}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-byd-black/70 via-transparent to-transparent" />

      <div className="relative w-full max-w-7xl mx-auto px-8 pb-16 flex justify-end">
        <p className="font-cursive text-white text-4xl md:text-5xl leading-relaxed text-right animate-fade-up">
          Build Your Dreams
        </p>
      </div>
    </section>
  );
}

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.946C.157 5.335 5.495 0 12.05 0a11.817 11.817 0 018.413 3.488 11.824 11.824 0 013.48 8.414c-.003 6.557-5.34 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.71.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
  </svg>
);

function Spec({ Icon, label, value }: { Icon: typeof Gauge; label: string; value: string }) {
  return (
    <div className="flex flex-col items-start gap-1">
      <Icon className="w-4 h-4 text-byd-blue" strokeWidth={1.5} />
      <div className="text-[10px] uppercase tracking-wider text-byd-black/50 font-semibold">
        {label}
      </div>
      <div className="text-sm font-display font-semibold text-byd-black">{value}</div>
    </div>
  );
}

function CarCard({ car }: { car: Car }) {
  return (
    <article className="group relative bg-white rounded-2xl overflow-hidden border border-byd-black/[0.06] hover:border-byd-blue/30 shadow-[0_2px_20px_-8px_rgba(0,0,0,0.08)] hover:shadow-[0_30px_60px_-20px_rgba(0,114,206,0.25)] transition-all duration-500 hover:-translate-y-1.5 flex flex-col">
      <div className="aspect-[16/10] bg-gradient-to-br from-byd-black/[0.03] to-byd-blue/[0.06] overflow-hidden">
        <img
          src={car.image}
          alt={`BYD ${car.model}`}
          width={1024}
          height={640}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        />
      </div>

      <div className="p-7 flex flex-col flex-1">
        <div className="text-[11px] uppercase tracking-[0.18em] text-byd-blue font-semibold">
          {car.category}
        </div>
        <h3 className="mt-2 font-display font-bold text-2xl text-byd-black tracking-tight">
          BYD {car.model}
        </h3>
        <p className="text-sm text-byd-black/60 mt-2 leading-relaxed">{car.tagline}</p>

        <div className="mt-6 pb-5 border-b border-byd-black/10">
          <div className="text-[11px] uppercase tracking-wider text-byd-black/50 font-semibold">
            Harga Mulai
          </div>
          <div className="font-display font-bold text-2xl text-byd-black mt-1">{car.price}</div>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-4">
          <Spec Icon={RouteIcon} label="Jarak" value={car.range} />
          <Spec Icon={Timer} label="0–100" value={car.accel} />
          <Spec Icon={Gauge} label="Daya" value={car.power} />
        </div>

        <a
          href={waLink(car.model)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-7 inline-flex items-center justify-center gap-2 bg-byd-whatsapp hover:bg-byd-whatsapp-deep text-white font-display font-semibold py-3.5 rounded-lg transition-all hover:shadow-lg text-sm tracking-wide"
        >
          <WhatsAppIcon />
          Tanya via WhatsApp
        </a>
      </div>
    </article>
  );
}

function Products() {
  return (
    <section id="produk" className="relative bg-gradient-to-b from-white to-[#f6f8fb] py-28">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-display font-semibold tracking-[0.25em] text-byd-blue uppercase">
            Lineup Lengkap
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl font-display font-bold text-byd-black tracking-tight">
            Pilihan Kendaraan Listrik BYD
          </h2>
          <p className="mt-5 text-byd-black/65 leading-relaxed">
            Dari city car efisien hingga SUV mewah, temukan kendaraan listrik yang dirancang untuk
            gaya hidup Anda.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {cars.map((c) => (
            <CarCard key={c.model} car={c} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Why() {
  const items = [
    {
      Icon: BatteryCharging,
      title: "Blade Battery Technology",
      desc: "Baterai Lithium Iron Phosphate yang lebih aman, padat, dan tahan lama.",
    },
    {
      Icon: Zap,
      title: "DC Fast Charging",
      desc: "Pengisian cepat hingga 80% dalam waktu kurang dari 30 menit.",
    },
    {
      Icon: ShieldCheck,
      title: "Garansi 8 Tahun",
      desc: "Perlindungan resmi pabrikan untuk baterai dan komponen utama.",
    },
    {
      Icon: Leaf,
      title: "Zero Emission",
      desc: "Berkendara tanpa jejak karbon untuk masa depan yang lebih bersih.",
    },
  ];
  return (
    <section id="tentang" className="relative bg-byd-black text-white py-28 clip-diagonal-top">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-display font-semibold tracking-[0.25em] text-byd-blue uppercase">
            Keunggulan
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl font-display font-bold tracking-tight">
            Kenapa Memilih BYD?
          </h2>
          <p className="mt-5 text-white/65 leading-relaxed">
            Inovasi yang teruji dan dipercaya jutaan pengemudi di seluruh dunia.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((it) => (
            <div
              key={it.title}
              className="bg-white/[0.04] hover:bg-white/[0.06] border border-white/10 hover:border-byd-blue/60 rounded-2xl p-8 transition-all hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-xl bg-byd-blue/15 flex items-center justify-center">
                <it.Icon className="w-6 h-6 text-byd-blue" strokeWidth={1.5} />
              </div>
              <h3 className="mt-6 font-display font-bold text-lg tracking-tight">{it.title}</h3>
              <p className="mt-2 text-sm text-white/65 leading-relaxed">{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section id="faq" className="bg-white py-28">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-display font-semibold tracking-[0.25em] text-byd-blue uppercase">
            Pertanyaan Umum
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl font-display font-bold text-byd-black tracking-tight">
            Yang Sering Ditanyakan
          </h2>
          <p className="mt-5 text-byd-black/65 leading-relaxed">
            Informasi seputar DP, kredit, garansi, dan pengiriman mobil BYD.
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full divide-y divide-byd-black/10 border-y border-byd-black/10">
          {faqs.map((item, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="border-b-0">
              <AccordionTrigger className="text-left font-display font-semibold text-base md:text-lg text-byd-black hover:no-underline hover:text-byd-blue py-6">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="text-byd-black/70 leading-relaxed text-[15px] pb-6">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="mt-12 text-center">
          <p className="text-byd-black/60 mb-4">Masih ada pertanyaan?</p>
          <a
            href={waLink("dan ingin bertanya lebih lanjut")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-byd-whatsapp hover:bg-byd-whatsapp-deep text-white font-display font-semibold px-7 py-3.5 rounded-lg transition-all hover:shadow-lg"
          >
            <WhatsAppIcon />
            Hubungi Sales Kami
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="kontak" className="bg-byd-black text-white pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-12">
        <div>
          <div className="font-display font-bold text-3xl text-byd-blue tracking-wider">BYD</div>
          <p className="mt-2 text-white/60 italic">Build Your Dreams</p>
          <p className="mt-6 text-sm text-white/70 max-w-sm leading-relaxed">
            Dealer resmi BYD Indonesia. Kami menghadirkan masa depan mobilitas listrik yang premium,
            aman, dan berkelanjutan.
          </p>
        </div>

        <div>
          <h4 className="font-display font-bold uppercase tracking-wider text-sm mb-4">Kontak</h4>
          <ul className="space-y-3 text-sm text-white/80">
            <li>Jl. Sudirman No. 1, Jakarta Pusat</li>
            <li>
              Telp:{" "}
              <a href="tel:+6281234567890" className="hover:text-byd-blue">
                +62 812-3456-7890
              </a>
            </li>
            <li>
              <a
                href={waLink("dan ingin informasi")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-byd-whatsapp hover:underline"
              >
                <WhatsAppIcon /> Chat WhatsApp
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-bold uppercase tracking-wider text-sm mb-4">
            Jam Operasional
          </h4>
          <ul className="space-y-2 text-sm text-white/80">
            <li>Senin – Sabtu: 09.00 – 18.00</li>
            <li>Minggu: 10.00 – 16.00</li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/10 text-center text-xs text-white/50">
        © 2024 BYD Indonesia Dealer Resmi. All rights reserved.
      </div>
    </footer>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-white font-body">
      <Nav />
      <main>
        <Hero />
        <Products />
        <Why />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
