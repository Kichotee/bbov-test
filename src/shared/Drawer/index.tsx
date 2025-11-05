import React, { memo, Fragment } from "react";
// import { Dialog, Transition } from "@headlessui/react";
import { Dialog } from "@base-ui-components/react/dialog";
import styles from "./styles.module.css";

interface IProps {
  isOpen: boolean;
  setIsOpen?: React.Dispatch<React.SetStateAction<boolean>>;
  title: string;
  body: string;
  isButtonShow: boolean;
  description?: string;
  CloseButtonPress: () => void;
  ButtonLabel: string;
  onClose?: () => void;
}

const DialogComponent = ({
  isOpen,
  setIsOpen,
  body,
  title,
  description,
  isButtonShow,
  CloseButtonPress,
  ButtonLabel,
  onClose,
}: IProps) => {
  const closeModal = () => {
    if (onClose) {
      onClose();
    } else if (setIsOpen) {
      setIsOpen(false);
    }
  };

  return (
    // <Transition appear show={isOpen} as={Fragment}>
    //   <Dialog as="div" className="relative z-10" onClose={closeModal}>
    //     <Transition.Child
    //       as={Fragment}
    //       enter="ease-out duration-300"
    //       enterFrom="opacity-0"
    //       enterTo="opacity-100"
    //       leave="ease-in duration-200"
    //       leaveFrom="opacity-100"
    //       leaveTo="opacity-0"
    //     >
    //       <div className="fixed inset-0 bg-black bg-opacity-25" />
    //     </Transition.Child>

    //     <div className="fixed inset-0 overflow-y-auto">
    //       <div className="flex min-h-full items-center justify-center p-4 text-center">
    //         <Transition.Child
    //           as={Fragment}
    //           enter="ease-out duration-300"
    //           enterFrom="opacity-0 scale-95"
    //           enterTo="opacity-100 scale-100"
    //           leave="ease-in duration-200"
    //           leaveFrom="opacity-100 scale-100"
    //           leaveTo="opacity-0 scale-95"
    //         >
    //           <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
    //             <Dialog.Title as="h3" className="text-lg font-medium leading-6 text-gray-900">
    //               {title}
    //             </Dialog.Title>

    //             <div className="mt-2">
    //               <p className="text-sm text-gray-500">{body}</p>
    //             </div>

    //             <div className="mt-4 float-right">
    //               {isButtonShow && (
    //                 <button
    //                   type="button"
    //                   className="inline-flex justify-center rounded-md border border-transparent bg-blue-100 px-4 py-2 text-sm font-medium text-blue-900 hover:bg-blue-200 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
    //                   onClick={CloseButtonPress}
    //                 >
    //                   {ButtonLabel}
    //                 </button>
    //               )}
    //             </div>
    //           </Dialog.Panel>
    //         </Transition.Child>
    //       </div>
    //     </div>
    //   </Dialog>
    // </Transition>

    <Dialog.Root open={isOpen} onOpenChange={closeModal}>
      <Dialog.Trigger className={styles.Button}>{ButtonLabel}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className={styles.DialogBackdrop} />
        <Dialog.Popup className={styles.DialogContent}>
          <Dialog.Title className={styles.DialogTitle}>{title}</Dialog.Title>
          {description && (
            <Dialog.Description className={styles.DialogDescription}>
              {description}
            </Dialog.Description>
          )}

          {body && <div className={styles.Body}>{body}</div>}

          <div className={styles.Actions}>
            <Dialog.Close className={styles.Button}>Close</Dialog.Close>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default memo(DialogComponent);
