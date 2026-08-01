import React, { useState } from "react";
import { INITIAL_SPORTS_TOURNAMENTS } from "../data/mockData";
import { SportsTournament } from "../types";
import { Trophy, Calendar, MapPin, UserPlus, FilePlus, Users, CheckSquare } from "lucide-react";

interface Props {
  unlockBadge: (badgeId: string) => void;
}

export default function SportsHub({ unlockBadge }: Props) {
  const [tournaments, setTournaments] = useState<SportsTournament[]>(INITIAL_SPORTS_TOURNAMENTS);
  const [activeTab, setActiveTab] = useState<'browse' | 'organize'>('browse');

  // TEAM REGISTRATION STATE
  const [selectedTournamentForReg, setSelectedTournamentForReg] = useState<SportsTournament | null>(null);
  const [teamName, setTeamName] = useState("");
  const [captainName, setCaptainName] = useState("");
  const [registeredTeamsList, setRegisteredTeamsList] = useState<any[]>([]);

  // NEW TOURNAMENT CREATOR STATES
  const [newTourneyName, setNewTourneyName] = useState("");
  const [newTourneySport, setNewTourneySport] = useState("Cricket");
  const [newTourneyLevel, setNewTourneyLevel] = useState<'College' | 'District' | 'State' | 'Open'>('College');
  const [newTourneyDate, setNewTourneyDate] = useState("");
  const [newTourneyLoc, setNewTourneyLoc] = useState("");
  const [newTourneyFee, setNewTourneyFee] = useState("");
  const [newTourneyPrizes, setNewTourneyPrizes] = useState("");

  const handleRegisterTeam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTournamentForReg || !teamName.trim() || !captainName.trim()) return;

    // Increment registeredTeamsCount in State
    setTournaments(prev => prev.map(t => {
      if (t.id === selectedTournamentForReg.id) {
        return { ...t, registeredTeamsCount: t.registeredTeamsCount + 1 };
      }
      return t;
    }));

    setRegisteredTeamsList([...registeredTeamsList, {
      id: Date.now(),
      tournamentName: selectedTournamentForReg.name,
      teamName,
      captainName
    }]);

    unlockBadge("fitness-guru"); // Unlock life balance badge
    alert(`🎉 Team "${teamName}" registered successfully for ${selectedTournamentForReg.name}!`);
    setTeamName("");
    setCaptainName("");
    setSelectedTournamentForReg(null);
  };

  const handleCreateTournament = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTourneyName.trim() || !newTourneyDate || !newTourneyLoc.trim()) {
      alert("Please fill in all necessary tournament parameters!");
      return;
    }

    const newTourney: SportsTournament = {
      id: `sport-${Date.now()}`,
      name: newTourneyName,
      sport: newTourneySport,
      level: newTourneyLevel,
      date: newTourneyDate,
      location: newTourneyLoc,
      registrationFee: newTourneyFee || "Free Entry",
      registeredTeamsCount: 0,
      organizer: "Student Club Member",
      prizes: newTourneyPrizes || "Trophy and Certificates"
    };

    setTournaments([newTourney, ...tournaments]);
    alert(`🏆 Tournament "${newTourneyName}" published successfully!`);
    
    // reset states
    setNewTourneyName("");
    setNewTourneyDate("");
    setNewTourneyLoc("");
    setNewTourneyFee("");
    setNewTourneyPrizes("");
    setActiveTab('browse');
  };

  return (
    <div className="space-y-6">
      <div className="flex border-b border-gray-100 overflow-x-auto gap-2 pb-1">
        <button
          onClick={() => {
            setActiveTab('browse');
            setSelectedTournamentForReg(null);
          }}
          className={`px-5 py-2.5 font-bold text-sm rounded-lg transition-all shrink-0 ${
            activeTab === 'browse' 
              ? "bg-indigo-600 text-white shadow-xs" 
              : "text-gray-500 hover:text-gray-900 hover:bg-slate-50"
          }`}
        >
          🏅 Browse Sports Tournaments
        </button>
        <button
          onClick={() => setActiveTab('organize')}
          className={`px-5 py-2.5 font-bold text-sm rounded-lg transition-all shrink-0 ${
            activeTab === 'organize' 
              ? "bg-indigo-600 text-white shadow-xs" 
              : "text-gray-500 hover:text-gray-900 hover:bg-slate-50"
          }`}
        >
          📣 Host / Organize Tournament
        </button>
      </div>

      {activeTab === 'browse' && (
        <div className="space-y-6">
          {/* Main Tournament Grid list */}
          {!selectedTournamentForReg ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {tournaments.map(tour => (
                <div key={tour.id} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xs flex flex-col justify-between hover:shadow-sm transition-shadow">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-black font-mono uppercase bg-indigo-50 text-indigo-700 px-2.5 py-0.5 rounded-full">
                        {tour.level} Level
                      </span>
                      <span className="text-xs text-gray-500 font-bold">{tour.sport}</span>
                    </div>

                    <h4 className="font-extrabold text-gray-800 text-base leading-snug">{tour.name}</h4>

                    <div className="space-y-1.5 text-xs text-gray-500">
                      <p className="flex items-center gap-1.5">
                        <Calendar size={14} className="text-indigo-500" /> {tour.date}
                      </p>
                      <p className="flex items-center gap-1.5">
                        <MapPin size={14} className="text-indigo-500" /> {tour.location}
                      </p>
                      <p className="flex items-center gap-1.5">
                        <Users size={14} className="text-indigo-500" /> Registered Teams: <strong className="text-gray-700">{tour.registeredTeamsCount}</strong>
                      </p>
                    </div>

                    <div className="p-3 bg-slate-50 rounded-2xl grid grid-cols-2 gap-2 text-xs border border-gray-100">
                      <div>
                        <span className="text-gray-400 block font-medium">Reg Fee</span>
                        <strong className="text-gray-700">{tour.registrationFee}</strong>
                      </div>
                      <div>
                        <span className="text-gray-400 block font-medium">Grand Prize</span>
                        <strong className="text-green-700 font-extrabold">{tour.prizes}</strong>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-gray-50 pt-3 mt-4 flex items-center justify-between">
                    <span className="text-[10px] text-gray-400 font-mono">By {tour.organizer}</span>
                    <button
                      onClick={() => setSelectedTournamentForReg(tour)}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-4 py-1.5 rounded-xl text-xs flex items-center gap-1.5 transition-all shadow-2xs"
                    >
                      <UserPlus size={14} /> Register Team
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* Team registration form sub-view */
            <div className="max-w-md mx-auto bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4">
              <div className="border-b border-gray-50 pb-3">
                <span className="text-xs text-indigo-600 font-mono font-bold">REGISTRATION PORTAL</span>
                <h4 className="font-bold text-gray-800 text-sm mt-0.5">{selectedTournamentForReg.name}</h4>
              </div>

              <form onSubmit={handleRegisterTeam} className="space-y-4 text-xs">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase">Team Name / College Club</label>
                  <input
                    type="text"
                    placeholder="E.g., Marvelous Mavericks"
                    className="w-full mt-1.5 p-2.5 border border-gray-200 rounded-xl text-xs focus:outline-hidden focus:border-indigo-500"
                    value={teamName}
                    onChange={e => setTeamName(e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase">Captain Name</label>
                  <input
                    type="text"
                    placeholder="E.g., Suresh G."
                    className="w-full mt-1.5 p-2.5 border border-gray-200 rounded-xl text-xs focus:outline-hidden focus:border-indigo-500"
                    value={captainName}
                    onChange={e => setCaptainName(e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase">Additional Players (Names separated by commas)</label>
                  <textarea
                    placeholder="Sanjay K., Rahul M., Deepika S."
                    className="w-full mt-1.5 p-2.5 border border-gray-200 rounded-xl text-xs h-16 resize-none focus:outline-hidden focus:border-indigo-500"
                    required
                  />
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedTournamentForReg(null)}
                    className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-2 rounded-xl transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 rounded-xl transition-all shadow-xs"
                  >
                    Submit Registration
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Registered Teams Summary Board */}
          {registeredTeamsList.length > 0 && (
            <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-xs space-y-3">
              <h4 className="font-bold text-gray-800 text-xs tracking-wide uppercase font-mono flex items-center gap-1">
                <CheckSquare className="text-green-600" size={16} /> My Active Sports Registrations
              </h4>
              <div className="space-y-2">
                {registeredTeamsList.map(reg => (
                  <div key={reg.id} className="p-3 bg-slate-50 border border-gray-100 rounded-xl flex justify-between items-center text-xs">
                    <div>
                      <strong className="text-gray-800">{reg.teamName}</strong>
                      <p className="text-gray-500 text-[10px] mt-0.5">Captain: {reg.captainName} • Event: {reg.tournamentName}</p>
                    </div>
                    <span className="text-[10px] bg-green-50 text-green-700 font-bold px-2 py-0.5 rounded-full font-mono">CONFIRMED</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ORGANIZE FORM TAB */}
      {activeTab === 'organize' && (
        <div className="max-w-lg mx-auto bg-white p-6 rounded-3xl border border-gray-100 shadow-xs space-y-4">
          <div className="border-b border-gray-50 pb-3 flex items-center gap-2">
            <FilePlus className="text-indigo-600" size={20} />
            <h3 className="font-bold text-gray-800 text-sm uppercase font-mono">Create Sports Tournament</h3>
          </div>

          <form onSubmit={handleCreateTournament} className="space-y-4 text-xs">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase">Tournament Title</label>
              <input
                type="text"
                placeholder="E.g., Inter-Hostel Volleyball Smash"
                className="w-full mt-1.5 p-2.5 border border-gray-200 rounded-xl text-xs"
                value={newTourneyName}
                onChange={e => setNewTourneyName(e.target.value)}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase">Sport Discipline</label>
                <select
                  value={newTourneySport}
                  onChange={e => setNewTourneySport(e.target.value)}
                  className="w-full mt-1.5 p-2.5 border border-gray-200 rounded-xl text-xs bg-white"
                >
                  <option value="Cricket">Cricket</option>
                  <option value="Football">Football</option>
                  <option value="Badminton">Badminton</option>
                  <option value="Volleyball">Volleyball</option>
                  <option value="Kabaddi">Kabaddi</option>
                  <option value="Chess">Chess</option>
                  <option value="Esports">Esports</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase">Tier Level</label>
                <select
                  value={newTourneyLevel}
                  onChange={e => setNewTourneyLevel(e.target.value as any)}
                  className="w-full mt-1.5 p-2.5 border border-gray-200 rounded-xl text-xs bg-white"
                >
                  <option value="College">College Only</option>
                  <option value="District">District Level</option>
                  <option value="State">State Level</option>
                  <option value="Open">Open Tournament</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase">Schedules Date</label>
                <input
                  type="date"
                  className="w-full mt-1.5 p-2.5 border border-gray-200 rounded-xl text-xs bg-white"
                  value={newTourneyDate}
                  onChange={e => setNewTourneyDate(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase">Ground Location / Gymkhana</label>
                <input
                  type="text"
                  placeholder="E.g. Main Stadium Turf"
                  className="w-full mt-1.5 p-2.5 border border-gray-200 rounded-xl text-xs"
                  value={newTourneyLoc}
                  onChange={e => setNewTourneyLoc(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase">Registration Fee (Per Player/Team)</label>
                <input
                  type="text"
                  placeholder="E.g., ₹200 / Team or Free"
                  className="w-full mt-1.5 p-2.5 border border-gray-200 rounded-xl text-xs"
                  value={newTourneyFee}
                  onChange={e => setNewTourneyFee(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase">Cash Prizes / Certificates</label>
                <input
                  type="text"
                  placeholder="E.g., ₹10,000 Cash + Medal"
                  className="w-full mt-1.5 p-2.5 border border-gray-200 rounded-xl text-xs"
                  value={newTourneyPrizes}
                  onChange={e => setNewTourneyPrizes(e.target.value)}
                />
              </div>
            </div>

            <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 rounded-xl transition-all shadow-xs">
              Publish Tournament & Fixtures
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
