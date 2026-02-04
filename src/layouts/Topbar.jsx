import { FaFacebook, FaInstagram, FaPhone, FaYoutube } from 'react-icons/fa'

const Topbar = () => {
    return (
        <div className="bg-slate-50 border-b border-slate-200 py-2 px-6 md:px-20 flex justify-between items-center text-sm">
            <div className="flex items-center gap-4">
                <span className="flex items-center gap-2">Follow us: <FaFacebook size={16} /> <FaInstagram size={16} /> <FaYoutube size={16} /></span>
                <span className="flex items-center gap-1 border-l pl-4"><FaPhone size={14} /> +91 (942) 674-7757</span>
            </div>
            <div className="uppercase tracking-wider font-semibold">Login</div>
        </div>
    )
}

export default Topbar