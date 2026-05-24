interface AdSpaceProps {
  type: 'sidebar-left' | 'sidebar-right' | 'horizontal-top' | 'horizontal-bottom';
}

export default function AdSpace({ type }: AdSpaceProps) {
  const getBannerDetails = () => {
    switch (type) {
      case 'sidebar-left':
        return {
          dims: 'w-[160px] h-[600px]',
          label: 'Sol Dikey Reklam (160x600)',
          desc: 'Sol Sütun (AdSense Dikey Reklam Sütunu)',
        };
      case 'sidebar-right':
        return {
          dims: 'w-[160px] h-[600px]',
          label: 'Sağ Dikey Reklam (160x600)',
          desc: 'Sağ Sütun (AdSense Dikey Reklam Sütunu)',
        };
      case 'horizontal-top':
        return {
          dims: 'w-full h-[90px]',
          label: 'Yatay Üst Reklam (728x90)',
          desc: 'Başlık Altı Banner Alanı',
        };
      case 'horizontal-bottom':
      default:
        return {
          dims: 'w-full h-[90px]',
          label: 'Yatay Alt Reklam (728x90)',
          desc: 'Sayfa Altı Reklam Alanı',
        };
    }
  };

  const info = getBannerDetails();

  if (type === 'sidebar-left' || type === 'sidebar-right') {
    return (
      <div 
        id={`ad-space-${type}`} 
        className={`hidden xl:flex flex-col items-center justify-center sticky top-6 bg-slate-50 border-2 border-dashed border-slate-200 rounded-xl p-4 text-center ${info.dims} select-none transition-colors hover:bg-slate-100 hover:border-slate-300`}
      >
        <div className="absolute top-2 left-2 bg-slate-200 text-[10px] uppercase font-bold text-slate-500 tracking-wider px-1.5 py-0.5 rounded">
          DESTEKÇİ / REKLAM
        </div>
        <div className="bg-white/80 p-3 rounded-full shadow-sm mb-3">
          <svg className="w-6 h-6 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
          </svg>
        </div>
        <p className="text-xs font-semibold text-slate-700 leading-tight mb-1">{info.label}</p>
        <p className="text-[11px] text-slate-400 leading-normal px-2">{info.desc}</p>
        <div className="mt-4 text-[10px] text-zinc-400 border-t border-slate-200 pt-3 w-full">
          AdSense <code className="bg-slate-200 px-1 py-0.5 rounded font-mono">&lt;ins&gt;</code> kodu buraya yerleşecek.
        </div>
      </div>
    );
  }

  // Horizontal banners (on tablet/mobile list margins)
  return (
    <div 
      id={`ad-space-${type}`}
      className="w-full bg-slate-50 border-2 border-dashed border-slate-200 rounded-xl p-3 flex flex-row items-center justify-between text-left select-none transition-colors hover:bg-slate-100 hover:border-slate-300 mb-6"
    >
      <div className="flex items-center gap-3">
        <div className="bg-white/80 p-2 rounded-lg shadow-sm">
          <svg className="w-5 h-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2z" />
          </svg>
        </div>
        <div>
          <span className="bg-slate-200 text-[9px] uppercase font-bold text-slate-500 tracking-wider px-1.5 py-0.5 rounded mr-2 inline-block">
            REKLAM ALANI
          </span>
          <span className="text-xs font-semibold text-slate-700 block sm:inline-block mt-1 sm:mt-0">{info.label}</span>
          <p className="text-[10px] text-slate-400 hidden sm:block">{info.desc}</p>
        </div>
      </div>
      <div className="text-[10px] text-zinc-400 font-mono text-right shrink-0">
        Google AdSense Entegrasyonu Hazır
      </div>
    </div>
  );
}
