import toast from "react-hot-toast";
import { useSearchParams } from "react-router-dom";
import { useDeals } from "@/hooks/useDeals";
import ModifiedDialog from "@/shared/Dialog/ModifiedDialog";
import Button from "@/shared/Buttons/Button";

type Props = {
  open: boolean;
  onClose: () => void;
};

export const DeleteDealModal = ({ open, onClose }: Props) => {
  const { removeProject, projects } = useDeals();

  const [searchParams] = useSearchParams();

  const deal = projects?.find((x) => {
    return x.id == Number(searchParams.get("id")!);
  });

  const deleteDeal = () => {
    removeProject(deal!);
    toast.success("Deal deleted");
    onClose();
  };

  return (
    <ModifiedDialog
      onAction={deleteDeal}
      onSeconAction={onClose}
      open={open}
      openText=" Delete Deal"
      onClose={onClose}
      actionText="Delete deal"
      title="Delete this deal"
      secActionText="Cancel"
    >
      <p className="lg:text-base text-sm text-center">Are you sure you want to delete this deal</p>
    </ModifiedDialog>
  );
};
