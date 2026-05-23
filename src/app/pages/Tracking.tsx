import { Card, CardHeader, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Input } from '../components/ui/Input';
import { Search, MapPin, Package, Truck, CheckCircle, Clock } from 'lucide-react';

const trackingDetails = {
  id: 'BK-2401',
  customer: 'Acme Corporation',
  status: 'In Transit',
  currentLocation: 'Vadodara Hub',
  origin: 'Mumbai Warehouse',
  destination: 'Delhi Central',
  estimatedDelivery: '2026-05-25 18:00',
  weight: '500 kg',
  trackingSteps: [
    { status: 'Created', location: 'Mumbai Warehouse', time: '2026-05-23 09:30', completed: true, description: 'Booking created and confirmed' },
    { status: 'Packed', location: 'Mumbai Warehouse', time: '2026-05-23 11:45', completed: true, description: 'Shipment packed and ready' },
    { status: 'Dispatched', location: 'Mumbai Hub', time: '2026-05-23 14:20', completed: true, description: 'Dispatched from origin hub' },
    { status: 'In Transit', location: 'Vadodara Hub', time: '2026-05-24 08:15', completed: true, description: 'Currently in transit' },
    { status: 'Out for Delivery', location: 'Delhi Central', time: '', completed: false, description: 'Will be out for delivery' },
    { status: 'Delivered', location: 'Delhi Central', time: '', completed: false, description: 'Delivered to customer' },
  ],
};

export function Tracking() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-[#111827]">Shipment Tracking</h1>
        <p className="text-[#64748B] mt-1">Track your shipments in real-time</p>
      </div>

      <Card>
        <CardHeader>
          <h3 className="font-semibold text-[#111827]">Track Shipment</h3>
        </CardHeader>
        <CardContent>
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]" size={20} />
              <input
                type="text"
                placeholder="Enter booking ID or tracking number..."
                defaultValue="BK-2401"
                className="w-full pl-10 pr-4 py-2 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
              />
            </div>
            <Button variant="primary">Track</Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <h3 className="font-semibold text-[#111827]">Shipment Details</h3>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-[#64748B]">Booking ID</p>
              <p className="font-medium text-[#111827] mt-1">{trackingDetails.id}</p>
            </div>
            <div>
              <p className="text-sm text-[#64748B]">Customer</p>
              <p className="font-medium text-[#111827] mt-1">{trackingDetails.customer}</p>
            </div>
            <div>
              <p className="text-sm text-[#64748B]">Current Status</p>
              <Badge variant="info" className="mt-1">{trackingDetails.status}</Badge>
            </div>
            <div>
              <p className="text-sm text-[#64748B]">Current Location</p>
              <p className="font-medium text-[#111827] mt-1 flex items-center gap-2">
                <MapPin size={16} className="text-[#2563EB]" />
                {trackingDetails.currentLocation}
              </p>
            </div>
            <div>
              <p className="text-sm text-[#64748B]">Weight</p>
              <p className="font-medium text-[#111827] mt-1">{trackingDetails.weight}</p>
            </div>
            <div>
              <p className="text-sm text-[#64748B]">Estimated Delivery</p>
              <p className="font-medium text-[#111827] mt-1 flex items-center gap-2">
                <Clock size={16} className="text-[#16A34A]" />
                {trackingDetails.estimatedDelivery}
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <h3 className="font-semibold text-[#111827]">Tracking Timeline</h3>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {trackingDetails.trackingSteps.map((step, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          step.completed ? 'bg-[#2563EB] text-white' : 'bg-[#E2E8F0] text-[#64748B]'
                        }`}
                      >
                        {step.completed ? (
                          <CheckCircle size={20} />
                        ) : index === trackingDetails.trackingSteps.findIndex((s) => !s.completed) ? (
                          <Truck size={20} />
                        ) : (
                          <Clock size={20} />
                        )}
                      </div>
                      {index < trackingDetails.trackingSteps.length - 1 && (
                        <div
                          className={`w-0.5 h-16 ${
                            step.completed ? 'bg-[#2563EB]' : 'bg-[#E2E8F0]'
                          }`}
                        />
                      )}
                    </div>
                    <div className="flex-1 pb-8">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className={`font-medium ${step.completed ? 'text-[#111827]' : 'text-[#64748B]'}`}>
                          {step.status}
                        </h4>
                        {step.time && (
                          <span className="text-sm text-[#64748B]">{step.time}</span>
                        )}
                      </div>
                      <p className="text-sm text-[#64748B] mb-1">{step.description}</p>
                      <p className="text-sm text-[#64748B] flex items-center gap-1">
                        <MapPin size={14} />
                        {step.location}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Card>
        <CardHeader>
          <h3 className="font-semibold text-[#111827]">Route Map</h3>
        </CardHeader>
        <CardContent>
          <div className="h-96 bg-[#F1F5F9] rounded-lg flex items-center justify-center">
            <div className="text-center">
              <MapPin size={48} className="text-[#64748B] mx-auto mb-4" />
              <p className="text-[#64748B]">Interactive map view</p>
              <p className="text-sm text-[#94A3B8] mt-1">
                {trackingDetails.origin} → {trackingDetails.destination}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
