export type ToastType = "info" | "warning" | "error";

export default interface IToast {
    id?: string,
    message: string,
    interval?: number,
    isUrgent?: boolean,

    title?: string,
    type?: ToastType,
    action?: () => void
}