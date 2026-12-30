import { Link } from "react-router-dom";

// Tiêu đề trang kèm đường dẫn, giống khối tiêu đề của các trang mẫu Lara Light Indigo.
const Banner = ({ title }) => {
    return (
        <section className="bg-indigo-50 border-b border-indigo-100 py-14">
            <div className="container mx-auto text-center">
                <h1 className="text-3xl md:text-4xl font-semibold text-gray-800">{title}</h1>
                <nav aria-label="Đường dẫn" className="mt-3 text-sm text-gray-500">
                    <Link to="/" className="text-indigo-500 hover:text-indigo-600 hover:underline transition">
                        <i className="pi pi-home mr-1 text-xs" aria-hidden="true"></i>
                        Trang chủ
                    </Link>
                    <span className="mx-2">/</span>
                    <span className="text-gray-700">{title}</span>
                </nav>
            </div>
        </section>
    );
};

export default Banner;
