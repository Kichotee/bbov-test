/* eslint-disable no-unused-vars */
import React from "react";
// import { Dialog, Transition } from "@headlessui/react";
import { BiX } from "react-icons/bi";

import { Dialog } from "@base-ui-components/react";
import { IModifiedDialog } from "@/types";
// import IconButton from "@/shared/Button/IconButton";
import Button from "@/shared/Buttons/Button";
// import CircularProgress from "@/shared/CircularProgress";

const ModifiedDialog = (props: IModifiedDialog) => {
  const {
    open,
    openText,
    onAction,
    actionText,
    onClose,
    title,
    children,
    secActionText,
    onSeconAction,
    description,
    loading,
    disabled,
    isSecCancel,
    hideDialogTitle,
    // actionSeverity,
    // secActionSeverity,
  } = props;
  return (
    <Dialog.Root open={open} onOpenChange={onClose}>
      <Dialog.Trigger className="flex h-10 !cursor-pointer items-center justify-center rounded-md   text-base font-medium text-gray-900 select-none  focus-visible:outline focus-visible:-outline-offset-1 focus-visible:outline-blue-800 active:bg-gray-100">
        {openText}
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 min-h-dvh bg-black opacity-20 transition-all duration-150 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0 dark:opacity-70 supports-[-webkit-touch-callout:none]:absolute" />

        <div className="flex fixed min-h-full items-center justify-center p-4 text-center">
          <Dialog.Popup className="fixed top-1/2 left-1/2 -mt-8 w-96 max-w-[calc(100vw-3rem)] -translate-x-1/2 -translate-y-1/2 rounded-lg bg-gray-50  p-6 text-gray-900 outline  outline-gray-200 transition-all duration-150 data-[ending-style]:scale-90 data-[ending-style]:opacity-0 data-[starting-style]:scale-90 data-[starting-style]:opacity-0 dark:outline-gray-300">
            {!hideDialogTitle && (
              <Dialog.Title className="-mt-1.5 mb-1 text-lg font-medium">
                <div className="flex justify-between items-center font-semibold">
                  <p className="text-neutral-black dark:text-white/80 flex-1">{title || ""}</p>
                  <Button
                    onClick={onClose}
                    className="outline-hidden border border-transparent hover:border-stone-400 duration-200 text-text-main dark:text-white rounded-sm"
                  >
                    <BiX />
                  </Button>
                </div>
              </Dialog.Title>
            )}
            <Dialog.Description className="p-6">
              {description && <p className=" text-neutral-body-text text-sm my-2">{description}</p>}
              <div>{children}</div>
            </Dialog.Description>
            <div className="sticky bottom-0">
              <div className="flex justify-center gap-4 items-center dark:bg-default-neutral-800 bg-neutral-bg py-4 px-6 ">
             

                {actionText && (
                  <Button
                    className="w-full dark:text-white/70 text-white"
                    themeColor="primary"
                    variant="contained"
                    onClick={() => {
                      if (onAction) {
                        onAction();
                      }
                    }}
                  
                    disabled={disabled || loading}
                  >
                    {actionText || "Ok"}
                  </Button>
                )}
              </div>
            </div>
          </Dialog.Popup>
        </div>
      </Dialog.Portal>
    </Dialog.Root>
    // <Transition appear show={open} as={React.Fragment}>
    // </Transition>
  );
};

ModifiedDialog.defaultProps = {
  actionSeverity: "secondary",
  secActionSeverity: "secondary",
};

export default React.memo(ModifiedDialog);
