import shopInfo from "../data/shopInfo";
import "./TopBar.css";

export default function TopBar() {
  return (
    <div className="topbar">
      <div className="container topbar__inner">
        <div className="topbar__left">
          <span>📍 {shopInfo.address}</span>
        </div>
        <div className="topbar__center">
          <span className="topbar__gst">GST NO. {shopInfo.gstNumber}</span>
        </div>
        <div className="topbar__right">
          <a href={`tel:${shopInfo.phoneDial}`}>{shopInfo.phone}</a>
          <a href={`https://wa.me/${shopInfo.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp</a>
          <a href={shopInfo.social.instagram} target="_blank" rel="noreferrer">Instagram</a>
          <a href={shopInfo.social.facebook} target="_blank" rel="noreferrer">Facebook</a>
        </div>
      </div>
    </div>
  );
}
