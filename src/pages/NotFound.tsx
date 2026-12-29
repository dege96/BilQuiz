import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-[radial-gradient(circle_at_top,_#5b2bb5,_#2a0f55_48%,_#16082e_100%)] px-6 text-center text-white">
      <div>
        <p className="text-sm font-black uppercase tracking-[0.2em] text-[#ffd54a]">BilQuiz</p>
        <h1 className="mt-3 text-5xl font-black">Sidan finns inte</h1>
        <Link to="/" className="mt-6 inline-flex h-12 items-center rounded-2xl bg-[#ffd54a] px-5 font-black text-[#2a0f55]">
          Till startsidan
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
