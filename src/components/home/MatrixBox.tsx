import { useEffect } from "react";
import clsx from "clsx";
import { ArrowDown, X } from "lucide-react";
import { useTrainStore } from "@/store/trainStore";
import { Spinner } from "@heroui/react";
import { useJourneyStore } from "@/store/journeyStore";
import { useMatrixStore } from "@/store/matrixStore";
import { isEmpty } from "lodash";

export default function MatrixBox() {
  const routeList = useTrainStore((state) => state.routeList);
  const formattedDate = useJourneyStore((state) => state.formattedJourneyDate);
  const createMatrix = useMatrixStore((state) => state.createMatrix);
  const isLoading = useMatrixStore((state) => state.isLoadingTicketFetching);
  const trainData = useMatrixStore((state) => state.trainData);
  const ticketFound = useMatrixStore((state) => state.ticketFound);
  const matrixProgress = useMatrixStore((state) => state.matrixProgress);

  useEffect(() => {
    if (!isEmpty(routeList)) {
      createMatrix();
    }
  }, [routeList]);

  return (
    <section className="w-full max-w-[100vw] overflow-hidden">
      {isLoading ? (
        <div className="text-center py-6 text-zinc-500 grid justify-items-center gap-2">
          <div className="flex items-center justify-center gap-2">
            <Spinner />
            Checking seats slowly to avoid account block...
          </div>
          {matrixProgress && (
            <p className="text-sm">
              {matrixProgress.current}/{matrixProgress.total}:{" "}
              {matrixProgress.from} → {matrixProgress.to}
            </p>
          )}
        </div>
      ) : trainData.length > 0 && ticketFound ? (
        <div className="grid gap-2">
          <p className="text-xs text-zinc-500 px-1">
            Scroll sideways to see more stations.
          </p>
          <div className="overflow-auto max-h-[70vh] rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900">
            <table className="border-collapse text-xs">
              <thead>
                <tr>
                  <th className="sticky top-0 left-0 z-30 min-w-24 bg-emerald-950 text-white p-2 text-left">
                    <span className="inline-flex items-center gap-1">
                      From <ArrowDown size={12} />
                    </span>
                  </th>
                  {routeList.map((city, idx) => (
                    <th
                      key={`head-${idx}`}
                      className="sticky top-0 z-20 min-w-[7.5rem] bg-emerald-900 text-white p-2 font-medium truncate"
                      title={city}
                    >
                      {city.replace(/_/g, " ")}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {trainData.map((row, i) => (
                  <tr key={i}>
                    <td
                      className="sticky left-0 z-10 min-w-24 bg-emerald-950 text-white p-2 truncate"
                      title={routeList[i]}
                    >
                      {routeList[i]}
                    </td>
                    {row.map((cell, j) => (
                      <td
                        key={j}
                        className={clsx(
                          "align-top p-1.5 border border-zinc-200 dark:border-zinc-800 min-w-[7.5rem] max-w-[8.5rem]",
                          j % 2 === 0
                            ? "bg-zinc-50 dark:bg-zinc-900"
                            : "bg-white dark:bg-zinc-950"
                        )}
                      >
                        {Array.isArray(cell) && cell.length > 0 ? (
                          <div className="grid gap-1">
                            {cell.map((item, k) => {
                              const total =
                                item.seat_counts.online +
                                item.seat_counts.offline;
                              if (total <= 0) return null;

                              return (
                                <div
                                  key={k}
                                  className="rounded-md border border-zinc-200 dark:border-zinc-700 p-1.5 leading-tight"
                                >
                                  <p className="font-semibold text-blue-600 dark:text-blue-400 truncate">
                                    {item.type}
                                  </p>
                                  <p className="text-green-700 dark:text-green-400">
                                    {total} seats ·{" "}
                                    {Number(item.fare) + item.vat_amount} TK
                                  </p>
                                  <a
                                    href={`https://eticket.railway.gov.bd/booking/train/search?fromcity=${encodeURIComponent(routeList[i])}&tocity=${encodeURIComponent(routeList[j])}&doj=${formattedDate}&class=${encodeURIComponent(item.type)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-1 inline-block px-2 py-0.5 font-semibold text-white bg-emerald-600 rounded hover:bg-emerald-700"
                                  >
                                    Buy
                                  </a>
                                </div>
                              );
                            })}
                          </div>
                        ) : (
                          <div className="flex items-center justify-center text-zinc-400 h-10">
                            <X size={14} />
                          </div>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}
    </section>
  );
}
