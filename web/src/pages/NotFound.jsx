import { Link } from "react-router";
import { Message } from "../components/States.jsx";
import { usePage } from "../usePage.js";

export default function NotFound() {
  usePage("الصفحة غير موجودة", "الصفحة غير موجودة في خريج.", "/");
  return (
    <Message title="الصفحة غير موجودة">
      <p>قد يكون الرابط قديمًا أو فيه خطأ.</p>
      <Link className="button" to="/careers">
        المسارات المهنية
      </Link>
    </Message>
  );
}
