import { useQuery } from "@tanstack/react-query";
import { fetchWithAuth } from "../Fetch/FetchWithAuth.js";
import { userNameStore } from "../store/playListStore.js";
import { useNavigate } from "react-router-dom";
import { ArrowRight, PlaySquare } from "lucide-react";
// import { Page, PageTitle, ErrorState, EmptyState } from "../ui/States";
import {
  Page,
  PageTitle,
  ErrorState,
  EmptyState,
} from "../UI_State/Ui_State.jsx";

export default function Subscription() {
  const navigate = useNavigate();
  const setUserName = userNameStore((state) => state.setUserName);
  const { data, isPending, isError, error } = useQuery({
    queryKey: ["subscriber"],
    queryFn: () => fetchWithAuth(import.meta.env.VITE_GET_SUBSCRIBER_URL),
  });

  if (isPending) {
    return (
      <Page>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="shimmer h-24 rounded-2xl" />
          ))}
        </div>
      </Page>
    );
  }
  if (isError) {
    return (
      <Page>
        <ErrorState error={error} />
      </Page>
    );
  }
  const subscribedTo = data?.data?.subscribe;

  return (
    <Page>
      <PageTitle
        title="Your subscriptions"
        subtitle={
          subscribedTo?.length
            ? `${subscribedTo.length} channels you follow`
            : "Channels you follow"
        }
      />

      {subscribedTo && subscribedTo.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {subscribedTo.map((data, index) => (
            <div
              onClick={() => {
                setUserName(data.userName);
                navigate("/channel");
              }}
              key={data._id || index}
              className="group animate-rise flex cursor-pointer items-center gap-4 rounded-2xl border border-zinc-200/80 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-500/10"
            >
              {/* Avatar */}
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full bg-gradient-to-br from-indigo-400 to-violet-500 p-0.5 sm:h-16 sm:w-16">
                <div className="h-full w-full overflow-hidden rounded-full bg-white">
                  {data.avatar ? (
                    <img
                      src={data.avatar}
                      alt={data.userName}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-indigo-50 text-xl font-bold text-indigo-600">
                      {data.userName?.charAt(0).toUpperCase()}
                    </div>
                  )}
                </div>
              </div>

              {/* Info */}
              <div className="min-w-0 flex-1">
                <h2 className="truncate text-base font-bold text-zinc-900 sm:text-lg">
                  {data.fullName}
                </h2>
                <p className="mt-0.5 truncate text-sm text-zinc-500">
                  @{data.userName}
                </p>
              </div>

              {/* Arrow */}
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-zinc-400 transition duration-300 group-hover:bg-indigo-600 group-hover:text-white">
                <ArrowRight
                  size={18}
                  className="transition group-hover:translate-x-0.5"
                />
              </span>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={PlaySquare}
          title="No subscriptions yet"
          text="Channels you subscribe to will appear here."
        />
      )}
    </Page>
  );
}
