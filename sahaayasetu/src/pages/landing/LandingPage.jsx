import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@mui/material';
import {
  Building2,
  ShieldCheck,
  Users,
  AlertCircle,
  Lock,
  CheckCircle2,
  ArrowRight,
  PhoneCall,
} from 'lucide-react';
import PublicLayout from '../../layouts/PublicLayout';

export function LandingPage() {
  return (
    <PublicLayout>
      {/* Hero & Role Selection */}
      <section id="home" className="pt-12 pb-10 sm:pt-16 sm:pb-12 px-4 sm:px-6">
        <div className="max-w-[1200px] mx-auto">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-[32px] sm:text-[42px] font-bold text-[#24312B] tracking-tight leading-[1.15] text-balance">
              Connecting Communities. Coordinating Aid. Delivering Hope.
            </h1>
            <p className="mt-4 text-[16px] sm:text-[17px] text-[#52635B] leading-relaxed max-w-2xl mx-auto">
              A unified platform connecting verified aid organizations, community needs and field
              volunteers to coordinate reliable resource distribution.
            </p>
          </div>

          {/* Three Equal Role Cards */}
          <div
            id="roles"
            className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch"
          >
            {/* Card 1: Partner Organization */}
            <div className="bg-white border border-[#DCE5DE] rounded-[10px] p-6 flex flex-col justify-between transition-colors duration-150 hover:border-[#9EB7A5]">
              <div>
                <div className="w-11 h-11 rounded-lg bg-[#E8F1EB] text-[#245B45] flex items-center justify-center mb-4">
                  <Building2 size={22} strokeWidth={1.9} />
                </div>
                <h2 className="text-[18px] font-semibold text-[#24312B] m-0">
                  Partner Organization
                </h2>
                <p className="mt-2 text-[14px] text-[#52635B] leading-relaxed">
                  Register your organization and contribute available resources to communities.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#DCE5DE] flex items-center gap-2.5">
                <Button
                  component={Link}
                  to="/auth/partner/login"
                  variant="contained"
                  fullWidth
                >
                  Login
                </Button>
                <Button
                  component={Link}
                  to="/auth/partner/register"
                  variant="outlined"
                  fullWidth
                >
                  Register
                </Button>
              </div>
            </div>

            {/* Card 2: Field Coordinator */}
            <div className="bg-white border border-[#DCE5DE] rounded-[10px] p-6 flex flex-col justify-between transition-colors duration-150 hover:border-[#9EB7A5]">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-lg bg-[#E8F1EB] text-[#245B45] flex items-center justify-center">
                    <ShieldCheck size={22} strokeWidth={1.9} />
                  </div>
                  <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[#52635B]">
                    <Lock size={13} />
                    Invitation Only
                  </span>
                </div>
                <h2 className="text-[18px] font-semibold text-[#24312B] m-0">
                  Field Coordinator
                </h2>
                <p className="mt-2 text-[14px] text-[#52635B] leading-relaxed">
                  Manage community needs, verify partners and coordinate resource distribution.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#DCE5DE] flex items-center gap-2.5">
                <Button
                  component={Link}
                  to="/auth/coordinator/login"
                  variant="contained"
                  fullWidth
                >
                  Login
                </Button>
                <Button
                  component={Link}
                  to="/auth/coordinator/activate"
                  variant="outlined"
                  fullWidth
                >
                  Activate Account
                </Button>
              </div>
            </div>

            {/* Card 3: Volunteer */}
            <div className="bg-white border border-[#DCE5DE] rounded-[10px] p-6 flex flex-col justify-between transition-colors duration-150 hover:border-[#9EB7A5]">
              <div>
                <div className="w-11 h-11 rounded-lg bg-[#E8F1EB] text-[#245B45] flex items-center justify-center mb-4">
                  <Users size={22} strokeWidth={1.9} />
                </div>
                <h2 className="text-[18px] font-semibold text-[#24312B] m-0">
                  Volunteer
                </h2>
                <p className="mt-2 text-[14px] text-[#52635B] leading-relaxed">
                  View assigned tasks and help coordinate resource pickup and delivery.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#DCE5DE] flex items-center gap-2.5">
                <Button
                  component={Link}
                  to="/auth/volunteer/login"
                  variant="contained"
                  fullWidth
                >
                  Login
                </Button>
                <Button
                  component={Link}
                  to="/auth/volunteer/register"
                  variant="outlined"
                  fullWidth
                >
                  Register
                </Button>
              </div>
            </div>
          </div>

          {/* Emergency Notice */}
          <div className="mt-7 bg-white border border-[#F2DBA5] rounded-[10px] px-5 py-4 flex items-start gap-3">
            <AlertCircle size={19} className="text-[#A36F11] shrink-0 mt-0.5" />
            <p className="text-[13.5px] text-[#24312B] m-0 leading-relaxed">
              <span className="font-semibold">Emergency Notice: </span>
              SahaayaSetu is intended for community aid coordination. Urgent life-threatening
              emergencies must be reported through official emergency services.
            </p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-12 px-4 sm:px-6 border-t border-[#DCE5DE] bg-white">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5">
            <h2 className="text-[22px] font-semibold text-[#24312B] tracking-tight m-0">
              Built for accountable humanitarian coordination
            </h2>
            <p className="mt-3 text-[14.5px] text-[#52635B] leading-relaxed">
              During community disruptions, fragmented spreadsheets and unverified channels slow down
              essential supplies. SahaayaSetu introduces a structured, auditable workflow from
              organization verification to verified last-mile acknowledgement.
            </p>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-[10px] border border-[#DCE5DE] bg-[#F7F9F7]">
              <h3 className="text-[15px] font-semibold text-[#24312B] m-0">
                Verified Partner Registry
              </h3>
              <p className="mt-1.5 text-[13.5px] text-[#52635B] leading-relaxed m-0">
                Only organizations whose registration documents are approved by Field Coordinators
                can publish resource offers into active relief pools.
              </p>
            </div>
            <div className="p-5 rounded-[10px] border border-[#DCE5DE] bg-[#F7F9F7]">
              <h3 className="text-[15px] font-semibold text-[#24312B] m-0">
                Multi-Partner Allocation
              </h3>
              <p className="mt-1.5 text-[13.5px] text-[#52635B] leading-relaxed m-0">
                Coordinators can fulfill a single community need by combining partial quantities from
                multiple partner organizations without duplicating requests.
              </p>
            </div>
            <div className="p-5 rounded-[10px] border border-[#DCE5DE] bg-[#F7F9F7]">
              <h3 className="text-[15px] font-semibold text-[#24312B] m-0">
                Duplicate Request Safeguards
              </h3>
              <p className="mt-1.5 text-[13.5px] text-[#52635B] leading-relaxed m-0">
                Similar community intake requests are flagged for human review and linked cleanly
                while preserving full audit trails.
              </p>
            </div>
            <div className="p-5 rounded-[10px] border border-[#DCE5DE] bg-[#F7F9F7]">
              <h3 className="text-[15px] font-semibold text-[#24312B] m-0">
                Verified Delivery Acknowledgement
              </h3>
              <p className="mt-1.5 text-[13.5px] text-[#52635B] leading-relaxed m-0">
                Field volunteers log pickups and verify handovers using a one-time community
                acknowledgement code.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-12 px-4 sm:px-6 border-t border-[#DCE5DE]">
        <div className="max-w-[1200px] mx-auto">
          <div className="max-w-xl">
            <h2 className="text-[22px] font-semibold text-[#24312B] tracking-tight m-0">
              How coordination works
            </h2>
            <p className="mt-2 text-[14.5px] text-[#52635B] m-0">
              Four structured stages connect verified aid supply to verified community demand.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                num: '01.',
                title: 'Verify & Onboard Partners',
                desc: 'Aid organizations submit official registration records for coordinator verification before listing supplies.',
              },
              {
                num: '02.',
                title: 'Log & Screen Needs',
                desc: 'Coordinators record privacy-aware area needs while duplicate detection prevents overlapping allocations.',
              },
              {
                num: '03.',
                title: 'Allocate Across NGOs',
                desc: 'Combine available balances from one or multiple verified partner offers against a single community need.',
              },
              {
                num: '04.',
                title: 'Dispatch & Acknowledge',
                desc: 'Assigned volunteers confirm pickup, deliver supplies, and record one-time code acknowledgement.',
              },
            ].map((step) => (
              <div
                key={step.num}
                className="bg-white border border-[#DCE5DE] rounded-[10px] p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="text-[13px] font-semibold text-[#245B45] tabular-nums">
                    {step.num}
                  </div>
                  <h3 className="mt-2 text-[15px] font-semibold text-[#24312B] m-0">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] text-[#52635B] leading-relaxed m-0">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety Information */}
      <section id="safety-information" className="py-12 px-4 sm:px-6 border-t border-[#DCE5DE] bg-white">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-3">
            <h2 className="text-[22px] font-semibold text-[#24312B] tracking-tight m-0">
              Safety Information & Data Privacy
            </h2>
            <p className="text-[14px] text-[#52635B] leading-relaxed m-0">
              SahaayaSetu follows privacy-preserving community coordination standards. Community
              needs are logged by approximate ward, sector, and household size bands rather than
              exposing individual personal addresses or sensitive beneficiary identities.
            </p>
            <ul className="space-y-2 pl-0 list-none m-0 pt-1">
              {[
                'Coordinator accounts require an official invitation token and cannot be self-registered.',
                'All allocation quantities are strictly validated against verified available balances.',
                'Every verification, allocation, duplicate resolution, and delivery creates an immutable audit record.',
              ].map((line, i) => (
                <li key={i} className="flex items-start gap-2.5 text-[13.5px] text-[#24312B]">
                  <CheckCircle2 size={16} className="text-[#258453] shrink-0 mt-0.5" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#F7F9F7] border border-[#DCE5DE] rounded-[10px] p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[#B83232] font-semibold text-[14px]">
                <PhoneCall size={17} />
                <span>Official Emergency Channels</span>
              </div>
              <p className="mt-2 text-[13px] text-[#52635B] leading-relaxed">
                For immediate medical trauma, fire, rescue, or life-threatening emergencies,
                contact your local emergency dispatch services directly before logging community
                supply requests.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#DCE5DE]">
              <Link
                to="/auth/partner/register"
                className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#245B45] no-underline hover:underline"
              >
                <span>Register a Partner Organization</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}

export default LandingPage;
