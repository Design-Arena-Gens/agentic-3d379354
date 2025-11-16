"use client";

import { useState } from "react";
import { Plus, Trash2, Edit2, Save, X, GraduationCap } from "lucide-react";

interface Activity {
  id: string;
  class: string;
  type: string;
  description: string;
  date: string;
  status: string;
}

export default function Dashboard() {
  const [activities, setActivities] = useState<Activity[]>([
    {
      id: "1",
      class: "Grade 10A",
      type: "Field Trip",
      description: "Visit to Science Museum",
      date: "2024-12-15",
      status: "Planned",
    },
    {
      id: "2",
      class: "Grade 9B",
      type: "Sports Day",
      description: "Annual athletics competition",
      date: "2024-12-10",
      status: "Completed",
    },
    {
      id: "3",
      class: "Grade 11C",
      type: "Workshop",
      description: "Career guidance workshop",
      date: "2024-12-20",
      status: "Planned",
    },
  ]);

  const [isAddingNew, setIsAddingNew] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [filterClass, setFilterClass] = useState("All");
  const [filterType, setFilterType] = useState("All");

  const [formData, setFormData] = useState<Activity>({
    id: "",
    class: "",
    type: "",
    description: "",
    date: "",
    status: "Planned",
  });

  const classes = ["All", "Grade 9A", "Grade 9B", "Grade 9C", "Grade 10A", "Grade 10B", "Grade 10C", "Grade 11A", "Grade 11B", "Grade 11C", "Grade 12A", "Grade 12B"];
  const types = ["All", "Field Trip", "Sports Day", "Workshop", "Parent Meeting", "Exam", "Cultural Event", "Club Activity", "Other"];
  const statuses = ["Planned", "In Progress", "Completed", "Cancelled"];

  const handleAddNew = () => {
    setIsAddingNew(true);
    setFormData({
      id: Date.now().toString(),
      class: "",
      type: "",
      description: "",
      date: "",
      status: "Planned",
    });
  };

  const handleEdit = (activity: Activity) => {
    setEditingId(activity.id);
    setFormData(activity);
  };

  const handleSave = () => {
    if (isAddingNew) {
      setActivities([...activities, formData]);
      setIsAddingNew(false);
    } else if (editingId) {
      setActivities(
        activities.map((act) => (act.id === editingId ? formData : act))
      );
      setEditingId(null);
    }
    setFormData({
      id: "",
      class: "",
      type: "",
      description: "",
      date: "",
      status: "Planned",
    });
  };

  const handleCancel = () => {
    setIsAddingNew(false);
    setEditingId(null);
    setFormData({
      id: "",
      class: "",
      type: "",
      description: "",
      date: "",
      status: "Planned",
    });
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this activity?")) {
      setActivities(activities.filter((act) => act.id !== id));
    }
  };

  const filteredActivities = activities.filter((activity) => {
    const classMatch = filterClass === "All" || activity.class === filterClass;
    const typeMatch = filterType === "All" || activity.type === filterType;
    return classMatch && typeMatch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-indigo-600 p-3 rounded-lg">
                <GraduationCap className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-800">
                  School Activity Dashboard
                </h1>
                <p className="text-gray-600 mt-1">
                  Track and manage all school activities
                </p>
              </div>
            </div>
            <button
              onClick={handleAddNew}
              className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors shadow-md"
            >
              <Plus className="w-5 h-5" />
              Add Activity
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Filter by Class
              </label>
              <select
                value={filterClass}
                onChange={(e) => setFilterClass(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                {classes.map((cls) => (
                  <option key={cls} value={cls}>
                    {cls}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Filter by Type
              </label>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                {types.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Add/Edit Form */}
        {(isAddingNew || editingId) && (
          <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              {isAddingNew ? "Add New Activity" : "Edit Activity"}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Class *
                </label>
                <select
                  value={formData.class}
                  onChange={(e) =>
                    setFormData({ ...formData, class: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  required
                >
                  <option value="">Select a class</option>
                  {classes.filter(c => c !== "All").map((cls) => (
                    <option key={cls} value={cls}>
                      {cls}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Type *
                </label>
                <select
                  value={formData.type}
                  onChange={(e) =>
                    setFormData({ ...formData, type: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  required
                >
                  <option value="">Select a type</option>
                  {types.filter(t => t !== "All").map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date *
                </label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) =>
                    setFormData({ ...formData, date: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Status *
                </label>
                <select
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({ ...formData, status: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  required
                >
                  {statuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description *
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  rows={3}
                  required
                />
              </div>
            </div>
            <div className="flex gap-3 mt-4">
              <button
                onClick={handleSave}
                disabled={
                  !formData.class ||
                  !formData.type ||
                  !formData.date ||
                  !formData.description
                }
                className="flex items-center gap-2 bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                <Save className="w-4 h-4" />
                Save
              </button>
              <button
                onClick={handleCancel}
                className="flex items-center gap-2 bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700 transition-colors"
              >
                <X className="w-4 h-4" />
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Activities Table */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-indigo-600 text-white">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Class
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Type
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Description
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Date
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredActivities.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                      No activities found. Add your first activity to get started!
                    </td>
                  </tr>
                ) : (
                  filteredActivities.map((activity) => (
                    <tr
                      key={activity.id}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-6 py-4 text-sm text-gray-900">
                        {activity.class}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">
                        {activity.type}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">
                        {activity.description}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">
                        {new Date(activity.date).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            activity.status === "Completed"
                              ? "bg-green-100 text-green-800"
                              : activity.status === "In Progress"
                              ? "bg-blue-100 text-blue-800"
                              : activity.status === "Cancelled"
                              ? "bg-red-100 text-red-800"
                              : "bg-yellow-100 text-yellow-800"
                          }`}
                        >
                          {activity.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleEdit(activity)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Edit"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(activity.id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-sm font-medium text-gray-600 mb-2">
              Total Activities
            </h3>
            <p className="text-3xl font-bold text-indigo-600">
              {filteredActivities.length}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Planned</h3>
            <p className="text-3xl font-bold text-yellow-600">
              {filteredActivities.filter((a) => a.status === "Planned").length}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-sm font-medium text-gray-600 mb-2">
              In Progress
            </h3>
            <p className="text-3xl font-bold text-blue-600">
              {
                filteredActivities.filter((a) => a.status === "In Progress")
                  .length
              }
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-sm font-medium text-gray-600 mb-2">
              Completed
            </h3>
            <p className="text-3xl font-bold text-green-600">
              {
                filteredActivities.filter((a) => a.status === "Completed")
                  .length
              }
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
