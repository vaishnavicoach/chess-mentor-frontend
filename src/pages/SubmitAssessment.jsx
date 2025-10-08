import React, { useState } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

// ✅ FIX: Use Vite-style environment variable (not process.env)
const API_BASE_URL =
  import.meta.env.VITE_API_URL
    ? `${import.meta.env.VITE_API_URL}/api`
    : "http://127.0.0.1:8000/api";

const SubmitAssessment = () => {
  console.log("✅ SubmitAssessment component loaded");

  const [formData, setFormData] = useState({
    player_name: "",
    opening: { white_openings: "", black_openings: "", preparation_depth: 1 },
    middlegame: { calculation_ability: 1, tactical_vision: 1 },
    endgame: { endgame_calculation: 1, theoretical_knowledge: 1 },
    psychology: { confidence_level: 1, motivation_level: 1 },
    study_habits: { daily_study_time: 10, study_consistency: 1 },
    general: { physical_stamina: 1, sleep_before_games: 8 },
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  // ✅ Handle input change
  const handleChange = (section, field, value) => {
    if (section === "player_name") {
      setFormData({ ...formData, player_name: value });
    } else {
      setFormData({
        ...formData,
        [section]: { ...formData[section], [field]: value },
      });
    }
  };

  // ✅ Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("🟢 handleSubmit triggered!");
    setIsSubmitting(true);

    try {
      console.log("🚀 API endpoint:", `${API_BASE_URL}/assessments`);
      console.log("📦 Payload being sent:", formData);

      // ✅ Now this hits your Render backend in production
      const response = await axios.post(`${API_BASE_URL}/assessments`, formData);

      console.log("✅ Assessment submitted:", response.data);
      alert("Assessment submitted successfully!");

      // Reset form
      setFormData({
        player_name: "",
        opening: { white_openings: "", black_openings: "", preparation_depth: 1 },
        middlegame: { calculation_ability: 1, tactical_vision: 1 },
        endgame: { endgame_calculation: 1, theoretical_knowledge: 1 },
        psychology: { confidence_level: 1, motivation_level: 1 },
        study_habits: { daily_study_time: 10, study_consistency: 1 },
        general: { physical_stamina: 1, sleep_before_games: 8 },
      });
    } catch (error) {
      console.error("❌ Submission error:", error.response?.data || error);
      alert(error.response?.data?.detail || "Failed to submit assessment.");
    }

    setIsSubmitting(false);
  };

  // ✅ Return UI
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-100 p-4">
      <Card className="w-full max-w-3xl shadow-xl border-0">
        <CardHeader className="bg-blue-700 text-white rounded-t-lg">
          <CardTitle className="text-center text-2xl">
            🧩 Player Assessment Form
          </CardTitle>
        </CardHeader>

        <CardContent className="p-6 space-y-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Player Name */}
            <div>
              <Label htmlFor="player_name">Player Name</Label>
              <Input
                id="player_name"
                type="text"
                value={formData.player_name}
                onChange={(e) =>
                  handleChange("player_name", null, e.target.value)
                }
                placeholder="Enter player's name"
                required
              />
            </div>

            {/* Opening Section */}
            <div>
              <h2 className="text-lg font-semibold mt-4">Opening Preparation</h2>
              <Label>White Openings</Label>
              <Input
                value={formData.opening.white_openings}
                onChange={(e) =>
                  handleChange("opening", "white_openings", e.target.value)
                }
              />
              <Label>Black Openings</Label>
              <Input
                value={formData.opening.black_openings}
                onChange={(e) =>
                  handleChange("opening", "black_openings", e.target.value)
                }
              />
            </div>

            {/* Middlegame Section */}
            <div>
              <h2 className="text-lg font-semibold mt-4">Middlegame</h2>
              <Label>Calculation Ability (1–10)</Label>
              <Input
                type="number"
                min="1"
                max="10"
                value={formData.middlegame.calculation_ability}
                onChange={(e) =>
                  handleChange(
                    "middlegame",
                    "calculation_ability",
                    parseInt(e.target.value)
                  )
                }
              />
              <Label>Tactical Vision (1–10)</Label>
              <Input
                type="number"
                min="1"
                max="10"
                value={formData.middlegame.tactical_vision}
                onChange={(e) =>
                  handleChange(
                    "middlegame",
                    "tactical_vision",
                    parseInt(e.target.value)
                  )
                }
              />
            </div>

            {/* Endgame Section */}
            <div>
              <h2 className="text-lg font-semibold mt-4">Endgame</h2>
              <Label>Theoretical Knowledge (1–10)</Label>
              <Input
                type="number"
                min="1"
                max="10"
                value={formData.endgame.theoretical_knowledge}
                onChange={(e) =>
                  handleChange(
                    "endgame",
                    "theoretical_knowledge",
                    parseInt(e.target.value)
                  )
                }
              />
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-green-700 hover:bg-green-800 text-white py-3 text-lg mt-4"
            >
              {isSubmitting ? "Submitting..." : "Submit Assessment"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default SubmitAssessment;
