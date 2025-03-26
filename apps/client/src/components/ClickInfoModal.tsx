'use client';
import { useClickAnalyticModalStore } from '@/store/current-modal-data.store';
import { useModalStore } from '@/store/modal.store';
import { DeviceTypeEnum, deviceTypeTranslations } from '@crm/shared';
import { Dialog, DialogPanel } from '@headlessui/react';

export const ClickInfoModal = function () {
  const open = useModalStore((s) => s.clickInfoOpen);
  const setOpen = useModalStore((s) => s.setOpen);
  const obj = useClickAnalyticModalStore((s) => s.obj);

  return (
    <Dialog
      as="div"
      open={open}
      className="fixed z-50"
      onClose={() => setOpen({ clickInfoOpen: false })}
    >
      <div className="fixed inset-0 flex w-screen items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
        <DialogPanel
          transition
          className="flex min-h-full items-center justify-center p-4 duration-300 ease-out"
        >
          <div
            role="dialog"
            className="fixed top-[50%] left-[50%] z-50 grid h-full max-h-[80vh] w-full max-w-xl min-w-[800px] translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 sm:rounded-lg"
          >
            <div className="overflow-scroll">
              <div className="flex flex-col space-y-1.5 text-center sm:text-left">
                <h2
                  className="flex items-center justify-between gap-2 text-lg leading-none font-semibold tracking-tight"
                  id="radix-:r40:"
                >
                  <div>
                    <span>Клик {obj?.clickId}</span>
                    <button
                      type="button"
                      onClick={() => setOpen({ clickInfoOpen: false })}
                      className="absolute top-4 right-4 cursor-pointer rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:outline-none disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-x h-4 w-4"
                      >
                        <path d="M18 6 6 18"></path>
                        <path d="m6 6 12 12"></path>
                      </svg>
                      <span className="sr-only">Close</span>
                    </button>
                  </div>
                </h2>
                <p
                  className="text-sm text-muted-foreground max-sm:text-left"
                  id="radix-:r41:"
                >
                  5 марта 2025 в 16:55
                </p>
              </div>
              <div className="space-y-3">
                <div className="w-full rounded bg-muted p-2 text-center font-medium text-muted-foreground">
                  Приложение
                </div>
                <table className="min-w-full">
                  <tbody>
                    <tr>
                      <td className="w-1/3">Приложение</td>
                      <td>
                        <a
                          className="text-blue-500 hover:underline"
                          href={`/apps/${obj?.appId}`}
                        >
                          {obj?.app.name}
                        </a>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div className="w-full rounded bg-muted p-2 text-center font-medium text-muted-foreground">
                  ГЕО
                </div>
                <table className="min-w-full">
                  <tbody>
                    <tr>
                      <td className="w-1/3">Страна</td>
                      <td>{obj?.country}</td>
                    </tr>
                    <tr>
                      <td className="w-1/3">Регион</td>
                      <td>{obj?.region}</td>
                    </tr>
                    <tr>
                      <td className="w-1/3">Город</td>
                      <td>{obj?.city}</td>
                    </tr>
                    <tr>
                      <td className="w-1/3">Язык</td>
                      <td>{obj?.language}</td>
                    </tr>
                  </tbody>
                </table>
                <div className="w-full rounded bg-muted p-2 text-center font-medium text-muted-foreground">
                  Устройство
                </div>
                <table className="min-w-full">
                  <tbody>
                    <tr>
                      <td className="w-1/3">Тип устройства</td>
                      <td>
                        {deviceTypeTranslations[
                          obj?.deviceType as DeviceTypeEnum
                        ] || 'Неизвестное устройство'}
                      </td>
                    </tr>
                    <tr>
                      <td className="w-1/3">User Agent</td>
                      <td className="false">{obj?.userAgent}</td>
                    </tr>
                    <tr>
                      <td className="w-1/3">Операционная система</td>
                      <td>{obj?.os}</td>
                    </tr>
                    <tr>
                      <td className="w-1/3">Версия ОС</td>
                      <td>{obj?.osVersion}</td>
                    </tr>
                    <tr>
                      <td className="w-1/3">Браузер</td>
                      <td>{obj?.browser}</td>
                    </tr>
                    <tr>
                      <td className="w-1/3">Версия браузера</td>
                      <td>{obj?.browserVersion}</td>
                    </tr>
                    <tr>
                      <td className="w-1/3">Модель устройства</td>
                      <td>{obj?.deviceModel}</td>
                    </tr>
                    <tr>
                      <td className="w-1/3">IP-адрес</td>
                      <td>
                        <a
                          className="text-blue-500 hover:underline"
                          target="_blank"
                          href={`https://check-host.net/ip-info?host=${obj?.ip}`}
                        >
                          {obj?.ip}
                        </a>
                      </td>
                    </tr>
                    <tr>
                      <td className="w-1/3">Провайдер</td>
                      <td className="space-x-3">
                        <span
                          className={obj?.appleModerator ? 'text-red-500' : ''}
                        >
                          {obj?.provider}
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="w-1/3">Модератор Apple</td>
                      <td>{obj?.appleModerator ? 'Да' : 'Нет'}</td>
                    </tr>
                    <tr>
                      <td className="w-1/3">Бот</td>
                      <td>{obj?.bot ? 'Да' : 'Нет'}</td>
                    </tr>
                    <tr>
                      <td className="w-1/3">VPN</td>
                      <td>{obj?.vpn ? 'Да' : 'Нет'}</td>
                    </tr>
                    <tr>
                      <td className="w-1/3">Направление</td>
                      <td>{obj?.clickFrom}</td>
                    </tr>
                    <tr>
                      <td className="w-1/3">Сообщение</td>
                      <td>{obj?.message}</td>
                    </tr>
                    <tr>
                      <td className="w-1/3">Дата</td>
                      <td>
                        {obj?.createdAt &&
                          new Intl.DateTimeFormat('ru-RU', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                          })
                            .format(new Date(obj?.createdAt))
                            .replace(' г.', '')}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  );
};
