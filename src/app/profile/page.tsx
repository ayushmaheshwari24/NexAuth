"use client";
import axios from "axios";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";

interface UserData {
  _id: string;
  username?: string;
  email?: string;
  isVerfied?: boolean;
  isVerified?: boolean;
}

export default function ProfilePage() {
  const router = useRouter();
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const getUserDetails = async () => {
    try {
      setLoading(true);
      const res = await axios.get("/api/users/me");
      console.log("User details:", res.data);
      setUserData(res.data.data);
      toast.success("User details fetched");
    } catch (error: any) {
      console.log(error.message);
      toast.error(error.response?.data?.error || "Failed to fetch user details");
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      setLoggingOut(true);
      await axios.get("/api/users/logout");
      toast.success("Logged out successfully");
      router.push("/login");
      router.refresh();
    } catch (error: any) {
      console.log(error.message);
      toast.error(error.message);
    } finally {
      setLoggingOut(false);
    }
  };

  useEffect(() => {
    getUserDetails();
  }, []);

  const isAccountVerified = userData?.isVerfied || userData?.isVerified;

  return (
    <div className="min-h-screen bg-[#050505] text-zinc-100 flex flex-col items-center justify-center px-4 py-10">
      {/* Top Navbar / Brand Bar */}
      <div className="w-full max-w-[460px] flex items-center justify-between mb-6">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-white text-black flex items-center justify-center shadow-sm">
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
              />
              <path strokeLinecap="round" strokeLinejoin="round" d="m9 12 2 2 4-4" />
            </svg>
          </div>
          <span className="text-base font-semibold tracking-tight text-white">
            NexAuth
          </span>
        </div>

        <button
          onClick={logout}
          disabled={loggingOut}
          className="px-3.5 py-1.5 rounded-lg bg-[#121215] hover:bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-xs font-medium text-zinc-300 hover:text-white transition flex items-center gap-1.5"
        >
          <span>{loggingOut ? "Signing out..." : "Sign Out"}</span>
          <svg
            className="w-3.5 h-3.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.8}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9"
            />
          </svg>
        </button>
      </div>

      {/* Main Profile Card */}
      <div className="w-full max-w-[460px] bg-[#0c0c0e] border border-zinc-800/90 rounded-2xl p-7 shadow-2xl">
        {/* Welcome & Credit Header */}
        <div className="pb-5 border-b border-zinc-800/80">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[11px] font-medium mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Authenticated Session Active
          </div>
          <h1 className="text-xl font-semibold tracking-tight text-white">
            Welcome to NexAuth
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Built and tested by{" "}
            <span className="text-zinc-200 font-medium">Ayush Maheshwari</span>
          </p>
        </div>

        {/* User Details Grid */}
        <div className="py-5 space-y-3">
          <div className="flex items-center justify-between p-3 rounded-xl bg-[#121215] border border-zinc-800/80">
            <span className="text-xs text-zinc-400">Username</span>
            <span className="text-xs font-medium text-white">
              {userData?.username || (loading ? "Loading..." : "—")}
            </span>
          </div>

          <div className="flex items-center justify-between p-3 rounded-xl bg-[#121215] border border-zinc-800/80">
            <span className="text-xs text-zinc-400">Email</span>
            <span className="text-xs font-medium text-zinc-200">
              {userData?.email || (loading ? "Loading..." : "—")}
            </span>
          </div>

          <div className="flex items-center justify-between p-3 rounded-xl bg-[#121215] border border-zinc-800/80">
            <span className="text-xs text-zinc-400">Verification</span>
            {userData ? (
              <span
                className={`text-[11px] font-medium px-2 py-0.5 rounded-md ${
                  isAccountVerified
                    ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                    : "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                }`}
              >
                {isAccountVerified ? "Verified" : "Pending Verification"}
              </span>
            ) : (
              <span className="text-xs text-zinc-500">—</span>
            )}
          </div>

          <div className="flex items-center justify-between p-3 rounded-xl bg-[#121215] border border-zinc-800/80">
            <span className="text-xs text-zinc-400">User ID</span>
            {userData?._id ? (
              <Link
                href={`/profile/${userData._id}`}
                className="text-xs font-mono text-zinc-200 hover:text-white underline underline-offset-4 transition truncate max-w-[200px]"
                title="Open dynamic profile route"
              >
                {userData._id}
              </Link>
            ) : (
              <span className="text-xs text-zinc-500">Not fetched</span>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
          <button
            onClick={getUserDetails}
            disabled={loading}
            className="flex-1 py-2.5 px-4 rounded-xl font-semibold text-xs bg-white hover:bg-zinc-200 text-black flex items-center justify-center gap-2 transition disabled:opacity-50"
          >
            <svg
              className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99"
              />
            </svg>
            <span>{loading ? "Fetching..." : "Get User Details"}</span>
          </button>

          {userData?._id && (
            <Link
              href={`/profile/${userData._id}`}
              className="py-2.5 px-4 rounded-xl font-medium text-xs bg-[#121215] hover:bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-200 text-center transition"
            >
              View ID Page →
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}