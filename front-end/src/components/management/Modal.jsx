import { Dialog } from "primereact/dialog";

const widths = { sm: "28rem", md: "42rem", lg: "64rem" };

// Popup dùng Dialog của PrimeReact; giao diện lấy từ theme Lara Light Indigo.
// Khi locked (đang lưu hoặc tải ảnh) không cho đóng để không mất kết quả yêu cầu đang gửi.
const Modal = ({ title, onClose, locked = false, size = "md", children }) => (
    <Dialog
        visible
        modal
        header={title}
        onHide={() => { if (!locked) onClose(); }}
        closable={!locked}
        closeOnEscape={!locked}
        dismissableMask={false}
        draggable={false}
        resizable={false}
        blockScroll
        style={{ width: "100%", maxWidth: widths[size], maxHeight: "92vh" }}
        maskStyle={{ backgroundColor: "rgba(0, 0, 0, 0.4)", padding: "0.75rem" }}
    >
        {children}
    </Dialog>
);

export default Modal;
