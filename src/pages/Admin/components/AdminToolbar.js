import { Button, Input } from "antd";

/** Tiêu đề trang + ô tìm kiếm + bộ lọc thêm (`extra`) + nút thêm mới. */
function AdminToolbar({ title, query, onQueryChange, searchPlaceholder, extra, onAdd, addLabel }) {
  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">{title}</h1>
      <div className="flex flex-row justify-between items-end mb-4">
        <div className="flex flex-row gap-2">
          {onQueryChange && (
            <div>
              <div>Search</div>
              <Input
                allowClear
                placeholder={searchPlaceholder}
                value={query}
                onChange={(e) => onQueryChange(e.target.value)}
                style={{ width: 300 }}
              />
            </div>
          )}
          {extra}
        </div>
        {onAdd && (
          <Button type="primary" onClick={onAdd}>
            {addLabel || "Add New"}
          </Button>
        )}
      </div>
    </>
  );
}

export default AdminToolbar;
