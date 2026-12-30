const RequestError = ({ retry, message = "Chưa tải được dữ liệu." }) => (
    <div role="alert" className="my-6 flex flex-wrap items-center gap-4 text-red-600">
        <p>{message}</p>
        <button type="button" onClick={retry}
            className="px-6 py-2 bg-indigo-500 text-white hover:bg-indigo-600 transition cursor-pointer">
            Thử lại
        </button>
    </div>
);

export default RequestError;
