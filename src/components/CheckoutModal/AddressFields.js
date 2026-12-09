import { Form, Input, Select } from "antd";
import useFetch from "../../hooks/useFetch";
import { getDistricts, getProvinces, getWards } from "../../api/locationApi";

const toOptions = (items) => items.map(({ code, name }) => ({ value: code, label: name }));

/**
 * Các ô chọn Tỉnh / Quận / Phường + địa chỉ chi tiết.
 * Dùng `labelInValue` nên giá trị trong form là `{ value: code, label: name }`.
 */
function AddressFields({ form }) {
  const province = Form.useWatch("province", form);
  const district = Form.useWatch("district", form);

  const { data: provinces } = useFetch(getProvinces, [], []);
  const { data: districts } = useFetch(
    async () => (province ? getDistricts(province.value) : []),
    [province?.value],
    []
  );
  const { data: wards } = useFetch(
    async () => (district ? getWards(district.value) : []),
    [district?.value],
    []
  );

  return (
    <>
      <div className="flex flex-row gap-3">
        <Form.Item
          label="Tỉnh/Thành"
          name="province"
          rules={[{ required: true, message: "Vui lòng chọn tỉnh/thành" }]}
          className="w-1/3"
        >
          <Select
            labelInValue
            allowClear
            showSearch
            optionFilterProp="label"
            placeholder="Chọn tỉnh/thành"
            options={toOptions(provinces)}
            onChange={() => form.setFieldsValue({ district: undefined, ward: undefined })}
          />
        </Form.Item>
        <Form.Item
          label="Quận/Huyện"
          name="district"
          rules={[{ required: true, message: "Vui lòng chọn quận/huyện" }]}
          className="w-1/3"
        >
          <Select
            labelInValue
            allowClear
            showSearch
            optionFilterProp="label"
            placeholder="Chọn quận/huyện"
            disabled={!districts.length}
            options={toOptions(districts)}
            onChange={() => form.setFieldsValue({ ward: undefined })}
          />
        </Form.Item>
        <Form.Item label="Xã/Phường" name="ward" className="w-1/3">
          <Select
            labelInValue
            allowClear
            showSearch
            optionFilterProp="label"
            placeholder="Chọn xã/phường"
            disabled={!wards.length}
            options={toOptions(wards)}
          />
        </Form.Item>
      </div>
      <Form.Item
        name="sub_address"
        label="Địa Chỉ"
        rules={[{ required: true, message: "Vui lòng nhập địa chỉ!" }]}
      >
        <Input placeholder="Số nhà, tên đường..." />
      </Form.Item>
    </>
  );
}

/** Ghép địa chỉ đầy đủ: "số nhà, phường, quận, tỉnh". */
export const buildFullAddress = ({ sub_address, ward, district, province }) =>
  [sub_address, ward?.label, district?.label, province?.label].filter(Boolean).join(", ");

export default AddressFields;
