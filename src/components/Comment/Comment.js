import { useState } from "react";
import { Button, Input, message } from "antd";
import AuthModal from "../Auth/AuthModal";
import useFetch from "../../hooks/useFetch";
import { createComment, getCommentsByProduct } from "../../api/commentApi";
import { getUserId } from "../../utils/auth";
import { formatDateTime } from "../../utils/format";
import { DEFAULT_AVATAR } from "../../constants";

function CommentItem({ comment }) {
  return (
    <div className="p-4 flex flex-row justify-between">
      <div className="flex flex-row gap-2">
        <img
          src={comment.user?.avatar || DEFAULT_AVATAR}
          alt="avatar"
          className="w-[40px] h-[40px] object-cover rounded-full"
        />
        <div className="font-semibold">{comment.user?.username}:</div>
        <div className="max-w-[400px]">{comment.content}</div>
      </div>
      <div>{formatDateTime(comment.createdAt)}</div>
    </div>
  );
}

/** Danh sách + ô gửi bình luận của một sản phẩm (chỉ hiện khi đã đăng nhập). */
function Comment({ productId }) {
  const [userId, setUserId] = useState(getUserId);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [text, setText] = useState("");

  const { data: comments, reload } = useFetch(
    async () => (productId ? [...(await getCommentsByProduct(productId))].reverse() : []),
    [productId],
    []
  );

  const handleSubmit = async () => {
    const content = text.trim();
    if (!content) return;

    try {
      await createComment({ product: productId, userId, content });
      setText("");
      reload();
    } catch {
      message.error("Không thể gửi bình luận, vui lòng thử lại.");
    }
  };

  if (!userId) {
    return (
      <div className="flex bg-white min-h-[300px] p-3 flex-row justify-center">
        Vui lòng&nbsp;
        <p onClick={() => setIsAuthModalOpen(true)} className="text-blue-600 cursor-pointer">
          đăng nhập
        </p>
        &nbsp;để xem và gửi bình luận
        <AuthModal
          open={isAuthModalOpen}
          onClose={() => setIsAuthModalOpen(false)}
          onLoginSuccess={() => setUserId(getUserId())}
        />
      </div>
    );
  }

  return (
    <div className="flex bg-white min-h-[300px] p-3 flex-col">
      {comments.length > 0 ? (
        <div className="flex h-[220px] w-full overflow-auto flex-col flex-grow">
          {comments.map((comment) => (
            <CommentItem key={comment._id} comment={comment} />
          ))}
        </div>
      ) : (
        <div className="h-[220px] flex justify-center">Hiện chưa có bình luận nào cho sản phẩm</div>
      )}
      <div className="mt-auto flex flex-row gap-2">
        <Input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onPressEnter={handleSubmit}
          placeholder="Viết bình luận của bạn..."
        />
        <Button type="primary" onClick={handleSubmit} disabled={!text.trim()}>
          Gửi Bình Luận
        </Button>
      </div>
    </div>
  );
}

export default Comment;
