import { useNavigate } from "react-router-dom";

export default function EmergencyBillboard2() {
  const navigate = useNavigate();

  return (
    <div className="bg-white flex flex-col justify-between items-center h-screen w-screen overflow-hidden" onClick={() => navigate('/design-hub')}>
        <main className="flex-1 w-full h-full flex flex-col items-center justify-center py-2 px-4 landscape:py-4 landscape:px-8">
            <h1 className="font-black text-[#FF0000] uppercase tracking-tighter leading-none text-center whitespace-nowrap text-[length:min(18vw,28vh)]">
                DỪNG LẠI NGAY!
            </h1>
            <div className="my-2 landscape:my-4 transform landscape:scale-110">
                <span className="inline-block bg-[#FFFF00] px-6 py-1 transform -skew-x-6">
                    <p className="font-bold text-black uppercase tracking-[0.2em] transform skew-x-6 text-center leading-none text-[length:min(5vw,8vh)]">
                        [DUNG LAI NGAY]
                    </p>
                </span>
            </div>
            <h2 className="font-black text-[#FF0000] text-center leading-tight whitespace-nowrap font-korean text-[length:min(10vw,16vh)]">
                즉시 정지! (긴급 명령)
            </h2>
        </main>
    </div>
  );
}
