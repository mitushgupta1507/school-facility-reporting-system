import { useState } from "react";
import {
  HiOutlinePlus,
  HiOutlineLocationMarker,
  HiOutlineCalendar,
  HiOutlinePhotograph,
  HiOutlineClipboardCheck,
} from "react-icons/hi";

import PageHeader from "../../components/common/PageHeader";
import FormCard from "../../components/common/FormCard";
import AnimatedInput from "../../components/common/AnimatedInput";
import AnimatedTextarea from "../../components/common/AnimatedTextarea";
import AnimatedSelect from "../../components/common/AnimatedSelect";
import FileUpload from "../../components/common/FileUpload";
import ImagePreview from "../../components/common/ImagePreview";
import PrimaryButton from "../../components/common/PrimaryButton";

const categoryOptions = [
  { value: "Electrical", label: "Electrical" },
  { value: "Furniture", label: "Furniture" },
  { value: "Plumbing", label: "Plumbing" },
  { value: "Cleaning", label: "Cleaning" },
  { value: "Painting", label: "Painting" },
  { value: "Others", label: "Others" },
];

const priorityOptions = [
  { value: "Low", label: "Low Priority" },
  { value: "Medium", label: "Medium Priority" },
  { value: "High", label: "High Priority" },
];

const ReportIssue = () => {
  const [images, setImages] = useState([]);

  const removeImage = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <section className="w-full">
      <div className="mx-auto w-full max-w-7xl px-6 py-10 lg:px-10">

        <PageHeader
          title="Report Maintenance Issue"
          subtitle="Submit a new infrastructure issue for quick assignment and resolution."
          breadcrumbs={[
            { label: "Dashboard" },
            { label: "Report Issue" },
          ]}
        />

        <div className="mt-8">

          <FormCard
            title="Issue Details"
            subtitle="Fill in all required information before submitting your report."
          >

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

              <AnimatedInput
                label="Issue Title"
                placeholder="Broken Classroom Bench"
                icon={<HiOutlineClipboardCheck size={20} />}
                required
              />

              <AnimatedSelect
                label="Category"
                options={categoryOptions}
                placeholder="Select Category"
                required
              />

              <AnimatedInput
                label="Location"
                placeholder="Classroom A-203"
                icon={<HiOutlineLocationMarker size={20} />}
                required
              />

              <AnimatedSelect
                label="Priority"
                options={priorityOptions}
                placeholder="Select Priority"
                required
              />

              <AnimatedInput
                label="Preferred Inspection Date"
                type="date"
                icon={<HiOutlineCalendar size={20} />}
              />

              <AnimatedInput
                label="Affected Area"
                placeholder="Second Floor"
              />

              <div className="md:col-span-2">
                <AnimatedTextarea
                  label="Issue Description"
                  placeholder="Describe the issue..."
                  rows={6}
                  required
                />
              </div>

              <div className="md:col-span-2">
                <FileUpload
                  label="Upload Supporting Images"
                  onChange={setImages}
                />
              </div>

              <div className="md:col-span-2">
                <ImagePreview
                  images={images}
                  onRemove={removeImage}
                />
              </div>

            </div>

            <div className="mt-10 flex justify-end gap-4">

              <PrimaryButton
                icon={<HiOutlinePhotograph size={20} />}
              >
                Save Draft
              </PrimaryButton>

              <PrimaryButton
                icon={<HiOutlinePlus size={20} />}
              >
                Submit Report
              </PrimaryButton>

            </div>

          </FormCard>

        </div>

      </div>
    </section>
  );
};

export default ReportIssue;