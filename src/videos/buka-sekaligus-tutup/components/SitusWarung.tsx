import React from "react";
import {Hidangan, Jenis} from "./Hidangan";
import {C} from "./palette";
import {inter, manrope} from "./fonts";

const MENU: {nama: string; ket: string; jenis: Jenis}[] = [
  {nama: "Nasi Goreng Kampung", ket: "Telur ceplok & acar", jenis: "nasgor"},
  {nama: "Mie Ayam", ket: "Ayam kecap & sawi", jenis: "mie"},
  {nama: "Es Teh Manis", ket: "Segar, pakai es batu", jenis: "esteh"},
  {nama: "Kopi Tubruk", ket: "Diseduh panas", jenis: "kopi"},
];

const Tombol: React.FC<{label: string; solid?: boolean; size: number}> = ({label, solid, size}) => (
  <div style={{
    padding: `${size * 0.6}px ${size * 1.3}px`, borderRadius: 99, fontSize: size, fontWeight: 600,
    background: solid ? C.teal : "transparent", color: solid ? C.peach : C.teal,
    border: `2px solid ${C.teal}`, whiteSpace: "nowrap",
  }}>{label}</div>
);

// Contoh desain website warung. Desktop 1200x750, HP 390x800
export const SitusWarung: React.FC<{mobile?: boolean; scroll?: number}> = ({mobile = false, scroll = 0}) => {
  const pad = mobile ? 20 : 48;
  return (
    <div style={{width: mobile ? 390 : 1200, height: mobile ? 800 : 750, overflow: "hidden", background: "#FFFFFF", color: C.slate, fontFamily: inter, fontWeight: 600}}>
      {/* navbar */}
      <div style={{height: mobile ? 96 : 76, padding: `${mobile ? 34 : 0}px ${pad}px 0`, display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: `1px solid ${C.mint}`}}>
        <div style={{fontFamily: manrope, fontWeight: 800, fontSize: 26, color: C.teal}}>Warung Mas</div>
        {mobile ? (
          <div style={{fontSize: 28}}>☰</div>
        ) : (
          <div style={{display: "flex", gap: 36, alignItems: "center", fontSize: 17}}>
            <span>Beranda</span><span>Menu</span><span>Jam Buka</span><span>Lokasi</span>
            <Tombol label="Pesan via WhatsApp" solid size={16} />
          </div>
        )}
      </div>

      <div style={{transform: `translateY(${-scroll}px)`}}>
        {/* hero */}
        <div style={{display: "flex", flexDirection: mobile ? "column" : "row", background: C.peach, padding: pad, gap: mobile ? 16 : 40, alignItems: "center"}}>
          <div style={{flex: 1, display: "flex", flexDirection: "column", gap: 16}}>
            <div style={{alignSelf: "flex-start", background: C.mint, color: C.teal, borderRadius: 99, padding: "6px 14px", fontSize: 15}}>● Buka setiap hari, 08.00–21.00</div>
            <div style={{fontFamily: manrope, fontWeight: 800, fontSize: mobile ? 36 : 52, lineHeight: 1.1}}>Masakan rumahan, hangat setiap hari</div>
            <div style={{fontSize: 17}}>Makan di tempat atau bungkus. Pesan dulu biar nggak antre.</div>
            <div style={{display: "flex", gap: 12}}>
              <Tombol label="Pesan Sekarang" solid size={17} />
              <Tombol label="Lihat Menu" size={17} />
            </div>
          </div>
          <div style={{width: mobile ? "100%" : 440, height: mobile ? 180 : 300, borderRadius: 24, overflow: "hidden"}}>
            <Hidangan jenis="nasgor" />
          </div>
        </div>

        {/* menu */}
        <div style={{padding: `24px ${pad}px`}}>
          <div style={{fontFamily: manrope, fontWeight: 800, fontSize: 28, marginBottom: 16}}>Menu Favorit</div>
          <div style={{display: "grid", gridTemplateColumns: `repeat(${mobile ? 2 : 4}, 1fr)`, gap: mobile ? 12 : 20}}>
            {MENU.map((m) => (
              <div key={m.nama} style={{borderRadius: 16, overflow: "hidden", border: `1px solid ${C.mint}`}}>
                <div style={{height: mobile ? 100 : 150}}><Hidangan jenis={m.jenis} /></div>
                <div style={{padding: 12}}>
                  <div style={{fontSize: mobile ? 14 : 17}}>{m.nama}</div>
                  <div style={{fontSize: 13, opacity: 0.7, marginTop: 4}}>{m.ket}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* jam & lokasi */}
        <div style={{background: C.slate, color: C.peach, padding: `28px ${pad}px 80px`, fontSize: 16, lineHeight: 1.8}}>
          Jam buka: 08.00–21.00 (setiap hari)<br />Alamat: Jl. Contoh No. 1
        </div>
      </div>
    </div>
  );
};
