"use client"

import { Camera } from "lucide-react"

const activities = [
  { type: "Glass", date: "Oct 28", weight: 10.3, earnings: 12.36 },
  { type: "Electronics", date: "Oct 26", weight: 4.0, earnings: 40.0 },
  { type: "Paper", date: "Oct 26", weight: 11.9, earnings: 9.52 },
  { type: "Electronics", date: "Oct 26", weight: 14.9, earnings: 149.0 },
  { type: "Organics", date: "Oct 24", weight: 10.5, earnings: 15.75, hasPhoto: true },
  { type: "Electronics", date: "Oct 26", weight: 4.2, earnings: 42.0 },
  { type: "Glass", date: "Oct 24", weight: 12.8, earnings: 15.36, hasPhoto: true },
  { type: "Organics", date: "Oct 23", weight: 15.0, earnings: 22.5 },
]

export function RecentActivity() {
  return (
    <div className="bg-card border border-border rounded-2xl p-6">
      <h2 className="text-xl font-bold mb-4">Recent Activity</h2>

      <div className="space-y-3">
        {activities.map((activity, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-3 rounded-lg hover:bg-accent transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-xs font-bold text-primary">{activity.type.charAt(0)}</span>
              </div>
              <div>
                <p className="font-medium">{activity.type}</p>
                <p className="text-sm text-muted-foreground">
                  {activity.date} - {activity.weight} kg
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {activity.hasPhoto && <Camera className="w-4 h-4 text-muted-foreground" />}
              <span className="font-semibold text-primary">+{activity.earnings.toFixed(2)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
