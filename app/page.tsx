"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { toast } from "@/hooks/use-toast"
import {
  ChefHat,
  BarChart3,
  ShoppingCart,
  Users,
  Navigation,
  Clock,
  Bell,
  Settings,
  Plus,
  Edit,
  Trash2,
  Check,
  X,
  Phone,
  MapPin,
  Search,
  Eye,
  ArrowLeft,
  Map,
  Globe,
  Shield,
  CreditCard,
  Smartphone,
  Mail,
  User,
  DollarSign,
  TrendingUp,
  Star,
  Save,
} from "lucide-react"

interface MenuItem {
  id: string
  name: string
  category: string
  price: string
  description: string
  image: string
  status: "available" | "out-of-stock"
}

interface BusinessProfile {
  restaurantName: string
  description: string
  cuisine: string
  phone: string
  email: string
  website: string
  address: string
  city: string
  region: string
  postalCode: string
  deliveryRadius: string
  minimumOrder: string
  deliveryFee: string
  estimatedDeliveryTime: string
  latitude: string
  longitude: string
}

interface DeliveryZone {
  id: string
  name: string
  areas: string[]
  deliveryFee: string
  minimumOrder: string
  estimatedTime: string
  isActive: boolean
}

interface BusinessHours {
  id: string
  day: string
  isOpen: boolean
  openTime: string
  closeTime: string
  breakStart?: string
  breakEnd?: string
  isSpecialHours: boolean
  specialNote?: string
}

export default function RestaurantVendorApp() {
  const [activeTab, setActiveTab] = useState("overview")
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [showOrderDetails, setShowOrderDetails] = useState(false)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [isEditingProfile, setIsEditingProfile] = useState(false)

  const [isAddZoneDialogOpen, setIsAddZoneDialogOpen] = useState(false)
  const [isEditZoneDialogOpen, setIsEditZoneDialogOpen] = useState(false)
  const [editingZone, setEditingZone] = useState<DeliveryZone | null>(null)

  const [isEditingHours, setIsEditingHours] = useState(false)
  const [businessHours, setBusinessHours] = useState<BusinessHours[]>([
    { id: "1", day: "Monday", isOpen: true, openTime: "08:00", closeTime: "22:00", isSpecialHours: false },
    { id: "2", day: "Tuesday", isOpen: true, openTime: "08:00", closeTime: "22:00", isSpecialHours: false },
    { id: "3", day: "Wednesday", isOpen: true, openTime: "08:00", closeTime: "22:00", isSpecialHours: false },
    { id: "4", day: "Thursday", isOpen: true, openTime: "08:00", closeTime: "22:00", isSpecialHours: false },
    { id: "5", day: "Friday", isOpen: true, openTime: "08:00", closeTime: "23:00", isSpecialHours: false },
    { id: "6", day: "Saturday", isOpen: true, openTime: "09:00", closeTime: "23:00", isSpecialHours: false },
    {
      id: "7",
      day: "Sunday",
      isOpen: true,
      openTime: "10:00",
      closeTime: "21:00",
      breakStart: "14:00",
      breakEnd: "16:00",
      isSpecialHours: false,
    },
  ])

  const [hoursFormData, setHoursFormData] = useState<BusinessHours[]>(businessHours)

  const businessProfile = useState<BusinessProfile>({
    restaurantName: "Mama Ntilie Restaurant",
    description:
      "Authentic Tanzanian cuisine serving traditional dishes with modern flair. We pride ourselves on using fresh, local ingredients to create memorable dining experiences.",
    cuisine: "Tanzanian",
    phone: "+255 712 345 678",
    email: "info@mamantilie.co.tz",
    website: "www.mamantilie.co.tz",
    address: "123 Uhuru Street",
    city: "Dar es Salaam",
    region: "Dar es Salaam",
    postalCode: "11101",
    deliveryRadius: "15",
    minimumOrder: "15,000",
    deliveryFee: "5,000",
    estimatedDeliveryTime: "30-45",
    latitude: "-6.7924",
    longitude: "39.2083",
  })[0]

  const [profileFormData, setProfileFormData] = useState<BusinessProfile>(businessProfile)

  const [deliveryZones, setDeliveryZones] = useState<DeliveryZone[]>([
    {
      id: "1",
      name: "City Center",
      areas: ["Kariakoo", "Ilala", "Upanga", "Kisutu"],
      deliveryFee: "3,000",
      minimumOrder: "10,000",
      estimatedTime: "20-30",
      isActive: true,
    },
    {
      id: "2",
      name: "Northern Suburbs",
      areas: ["Mikocheni", "Masaki", "Oyster Bay", "Ada Estate"],
      deliveryFee: "5,000",
      minimumOrder: "15,000",
      estimatedTime: "30-45",
      isActive: true,
    },
    {
      id: "3",
      name: "Southern Areas",
      areas: ["Temeke", "Kigamboni", "Mbagala"],
      deliveryFee: "8,000",
      minimumOrder: "20,000",
      estimatedTime: "45-60",
      isActive: false,
    },
  ])

  const [zoneFormData, setZoneFormData] = useState({
    name: "",
    areas: "",
    deliveryFee: "",
    minimumOrder: "",
    estimatedTime: "",
    isActive: true,
  })

  const cuisineTypes = [
    "Tanzanian",
    "African",
    "International",
    "Indian",
    "Chinese",
    "Italian",
    "Fast Food",
    "Seafood",
    "Vegetarian",
    "Mixed Cuisine",
  ]

  const regions = [
    "Dar es Salaam",
    "Arusha",
    "Mwanza",
    "Dodoma",
    "Mbeya",
    "Morogoro",
    "Tanga",
    "Tabora",
    "Kigoma",
    "Mtwara",
    "Iringa",
    "Singida",
  ]

  const handleSaveHours = () => {
    setBusinessHours(hoursFormData)
    setIsEditingHours(false)

    toast({
      title: "Business Hours Updated",
      description: "Your operating hours have been updated successfully.",
    })
  }

  const handleCancelHoursEdit = () => {
    setHoursFormData(businessHours)
    setIsEditingHours(false)
  }

  const updateHourField = (dayId: string, field: keyof BusinessHours, value: any) => {
    setHoursFormData(hoursFormData.map((hour) => (hour.id === dayId ? { ...hour, [field]: value } : hour)))
  }

  const toggleDayOpen = (dayId: string) => {
    setHoursFormData(hoursFormData.map((hour) => (hour.id === dayId ? { ...hour, isOpen: !hour.isOpen } : hour)))
  }

  const formatTime = (time: string) => {
    if (!time) return ""
    const [hours, minutes] = time.split(":")
    const hour = Number.parseInt(hours)
    const ampm = hour >= 12 ? "PM" : "AM"
    const displayHour = hour % 12 || 12
    return `${displayHour}:${minutes} ${ampm}`
  }

  const getCurrentStatus = () => {
    const now = new Date()
    const currentDay = now.toLocaleDateString("en-US", { weekday: "long" })
    const currentTime = now.toTimeString().slice(0, 5)

    const todayHours = businessHours.find((hour) => hour.day === currentDay)
    if (!todayHours || !todayHours.isOpen) {
      return { isOpen: false, message: "Closed today" }
    }

    if (currentTime >= todayHours.openTime && currentTime <= todayHours.closeTime) {
      if (
        todayHours.breakStart &&
        todayHours.breakEnd &&
        currentTime >= todayHours.breakStart &&
        currentTime <= todayHours.breakEnd
      ) {
        return { isOpen: false, message: "On break" }
      }
      return { isOpen: true, message: `Open until ${formatTime(todayHours.closeTime)}` }
    }

    return { isOpen: false, message: `Opens at ${formatTime(todayHours.openTime)}` }
  }

  const status = getCurrentStatus()

  const handleAddZone = () => {
    if (!zoneFormData.name || !zoneFormData.areas || !zoneFormData.deliveryFee || !zoneFormData.minimumOrder) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      })
      return
    }

    const newZone: DeliveryZone = {
      id: Date.now().toString(),
      name: zoneFormData.name,
      areas: zoneFormData.areas.split(",").map((area) => area.trim()),
      deliveryFee: zoneFormData.deliveryFee,
      minimumOrder: zoneFormData.minimumOrder,
      estimatedTime: zoneFormData.estimatedTime,
      isActive: zoneFormData.isActive,
    }

    setDeliveryZones([...deliveryZones, newZone])
    setZoneFormData({ name: "", areas: "", deliveryFee: "", minimumOrder: "", estimatedTime: "", isActive: true })
    setIsAddZoneDialogOpen(false)

    toast({
      title: "Delivery Zone Added",
      description: `${zoneFormData.name} has been added to your delivery zones.`,
    })
  }

  const handleEditZone = () => {
    if (
      !zoneFormData.name ||
      !zoneFormData.areas ||
      !zoneFormData.deliveryFee ||
      !zoneFormData.minimumOrder ||
      !editingZone
    ) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      })
      return
    }

    const updatedZones = deliveryZones.map((zone) =>
      zone.id === editingZone.id
        ? {
            ...zone,
            name: zoneFormData.name,
            areas: zoneFormData.areas.split(",").map((area) => area.trim()),
            deliveryFee: zoneFormData.deliveryFee,
            minimumOrder: zoneFormData.minimumOrder,
            estimatedTime: zoneFormData.estimatedTime,
            isActive: zoneFormData.isActive,
          }
        : zone,
    )

    setDeliveryZones(updatedZones)
    setZoneFormData({ name: "", areas: "", deliveryFee: "", minimumOrder: "", estimatedTime: "", isActive: true })
    setIsEditZoneDialogOpen(false)
    setEditingZone(null)

    toast({
      title: "Delivery Zone Updated",
      description: `${zoneFormData.name} has been updated successfully.`,
    })
  }

  const handleDeleteZone = (id: string) => {
    const zone = deliveryZones.find((zone) => zone.id === id)
    setDeliveryZones(deliveryZones.filter((zone) => zone.id !== id))

    toast({
      title: "Delivery Zone Removed",
      description: `${zone?.name} has been removed from your delivery zones.`,
    })
  }

  const handleToggleZone = (id: string) => {
    const updatedZones = deliveryZones.map((zone) => (zone.id === id ? { ...zone, isActive: !zone.isActive } : zone))
    setDeliveryZones(updatedZones)

    const zone = deliveryZones.find((zone) => zone.id === id)
    toast({
      title: zone?.isActive ? "Zone Deactivated" : "Zone Activated",
      description: `${zone?.name} has been ${zone?.isActive ? "deactivated" : "activated"}.`,
    })
  }

  const openEditZoneDialog = (zone: DeliveryZone) => {
    setEditingZone(zone)
    setZoneFormData({
      name: zone.name,
      areas: zone.areas.join(", "),
      deliveryFee: zone.deliveryFee,
      minimumOrder: zone.minimumOrder,
      estimatedTime: zone.estimatedTime,
      isActive: zone.isActive,
    })
    setIsEditZoneDialogOpen(true)
  }

  const handleSaveProfile = () => {
    setIsEditingProfile(false)

    toast({
      title: "Profile Updated",
      description: "Your business profile has been updated successfully.",
    })
  }

  const handleCancelProfileEdit = () => {
    setProfileFormData(businessProfile)
    setIsEditingProfile(false)
  }

  const [menuItems, setMenuItems] = useState<MenuItem[]>([
    {
      id: "1",
      name: "Ugali na Nyama",
      category: "Main Course",
      price: "25,000",
      description: "Traditional Tanzanian dish with ugali and meat stew",
      image: "/placeholder.svg?height=200&width=300",
      status: "available",
    },
    {
      id: "2",
      name: "Pilau",
      category: "Rice Dishes",
      price: "18,000",
      description: "Spiced rice dish with aromatic flavors",
      image: "/placeholder.svg?height=200&width=300",
      status: "available",
    },
    {
      id: "3",
      name: "Samaki wa Nazi",
      category: "Seafood",
      price: "35,000",
      description: "Fish cooked in coconut curry sauce",
      image: "/placeholder.svg?height=200&width=300",
      status: "available",
    },
    {
      id: "4",
      name: "Chapati",
      category: "Bread",
      price: "3,000",
      description: "Soft flatbread perfect with any meal",
      image: "/placeholder.svg?height=200&width=300",
      status: "out-of-stock",
    },
    {
      id: "5",
      name: "Mandazi",
      category: "Desserts",
      price: "2,500",
      description: "Sweet fried dough, perfect for tea time",
      image: "/placeholder.svg?height=200&width=300",
      status: "available",
    },
    {
      id: "6",
      name: "Mchuzi wa Samaki",
      category: "Seafood",
      price: "28,000",
      description: "Fish in rich tomato and spice sauce",
      image: "/placeholder.svg?height=200&width=300",
      status: "available",
    },
  ])

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    description: "",
    status: "available" as "available" | "out-of-stock",
  })

  const categories = ["Main Course", "Rice Dishes", "Seafood", "Bread", "Desserts", "Beverages", "Appetizers"]

  const handleAddProduct = () => {
    if (!formData.name || !formData.category || !formData.price) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      })
      return
    }

    const newItem: MenuItem = {
      id: Date.now().toString(),
      name: formData.name,
      category: formData.category,
      price: formData.price,
      description: formData.description,
      image: `/placeholder.svg?height=200&width=300&query=${encodeURIComponent(formData.name)}`,
      status: formData.status,
    }

    setMenuItems([...menuItems, newItem])
    setFormData({ name: "", category: "", price: "", description: "", status: "available" })
    setIsAddDialogOpen(false)

    toast({
      title: "Product Added",
      description: `${formData.name} has been added to your menu.`,
    })
  }

  const handleEditProduct = () => {
    if (!formData.name || !formData.category || !formData.price || !editingItem) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      })
      return
    }

    const updatedItems = menuItems.map((item) =>
      item.id === editingItem.id
        ? {
            ...item,
            name: formData.name,
            category: formData.category,
            price: formData.price,
            description: formData.description,
            status: formData.status,
          }
        : item,
    )

    setMenuItems(updatedItems)
    setFormData({ name: "", category: "", price: "", description: "", status: "available" })
    setIsEditDialogOpen(false)
    setEditingItem(null)

    toast({
      title: "Product Updated",
      description: `${formData.name} has been updated successfully.`,
    })
  }

  const handleDeleteProduct = (id: string) => {
    const item = menuItems.find((item) => item.id === id)
    setMenuItems(menuItems.filter((item) => item.id !== id))

    toast({
      title: "Product Removed",
      description: `${item?.name} has been removed from your menu.`,
    })
  }

  const openEditDialog = (item: MenuItem) => {
    setEditingItem(item)
    setFormData({
      name: item.name,
      category: item.category,
      price: item.price,
      description: item.description,
      status: item.status,
    })
    setIsEditDialogOpen(true)
  }

  const filteredMenuItems = menuItems.filter(
    (item) =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const [orders, setOrders] = useState([
    {
      id: "#1234",
      customer: "John Doe",
      phone: "+255 712 345 678",
      address: "Mikocheni, Dar es Salaam",
      items: ["Margherita Pizza", "Caesar Salad"],
      total: "68,400",
      status: "new",
      time: "5 min ago",
      estimatedTime: "20 min",
    },
    {
      id: "#1235",
      customer: "Sarah Wilson",
      phone: "+255 754 987 654",
      address: "Masaki, Dar es Salaam",
      items: ["Chicken Alfredo", "Garlic Bread"],
      total: "76,800",
      status: "preparing",
      time: "12 min ago",
      estimatedTime: "15 min",
    },
    {
      id: "#1237",
      customer: "Emma Davis",
      phone: "+255 678 123 456",
      address: "Oyster Bay, Dar es Salaam",
      items: ["Fish Tacos", "Guacamole"],
      total: "46,800",
      status: "new",
      time: "2 min ago",
      estimatedTime: "25 min",
    },
  ])

  const handleAcceptOrder = (orderId: string) => {
    setOrders(orders.map((order) => (order.id === orderId ? { ...order, status: "preparing" } : order)))
    toast({
      title: "Order Accepted",
      description: `Order ${orderId} has been accepted and is now being prepared.`,
    })
  }

  const handleRejectOrder = (orderId: string) => {
    setOrders(orders.map((order) => (order.id === orderId ? { ...order, status: "rejected" } : order)))
    toast({
      title: "Order Rejected",
      description: `Order ${orderId} has been rejected.`,
      variant: "destructive",
    })
  }

  const handleMarkReady = (orderId: string) => {
    setOrders(orders.map((order) => (order.id === orderId ? { ...order, status: "ready" } : order)))
    toast({
      title: "Order Ready",
      description: `Order ${orderId} is ready for pickup/delivery.`,
    })
  }

  const handleMarkDelivered = (orderId: string) => {
    setOrders(orders.map((order) => (order.id === orderId ? { ...order, status: "delivered" } : order)))
    toast({
      title: "Order Delivered",
      description: `Order ${orderId} has been marked as delivered.`,
    })
  }

  const handleViewOrderDetails = (order) => {
    setSelectedOrder(order)
    setShowOrderDetails(true)
  }

  const handleBackFromOrderDetails = () => {
    setShowOrderDetails(false)
    setSelectedOrder(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-50/30">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur supports-[backdrop-filter]:bg-card/50">
        <div className="flex h-16 items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-3">
            {showOrderDetails && (
              <Button variant="ghost" size="icon" onClick={handleBackFromOrderDetails}>
                <ArrowLeft className="h-5 w-5" />
              </Button>
            )}
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <ChefHat className="h-6 w-6" />
            </div>
            <div>
              <h1 className="font-space-grotesk text-lg md:text-xl font-bold">{businessProfile.restaurantName}</h1>
              <p className="text-xs md:text-sm text-muted-foreground">
                {showOrderDetails ? "Order Details" : "Vendor Dashboard"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 md:gap-4">
            <div className="flex items-center gap-2">
              <div className={`h-2 w-2 rounded-full ${status.isOpen ? "bg-green-500" : "bg-red-500"}`} />
              <span className="text-sm text-muted-foreground hidden md:inline">{status.message}</span>
            </div>
            <Button variant="ghost" size="icon">
              <Bell className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" onClick={() => setActiveTab("settings")}>
              <Settings className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      {showOrderDetails && selectedOrder ? (
        <div className="p-4 md:p-6">
          <div className="max-w-4xl mx-auto space-y-6">
            <Card>
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <CardTitle className="text-2xl">Order {selectedOrder.id}</CardTitle>
                    <CardDescription>Placed on {selectedOrder.time}</CardDescription>
                  </div>
                  <Badge
                    variant={
                      selectedOrder.status === "new"
                        ? "outline"
                        : selectedOrder.status === "preparing"
                          ? "secondary"
                          : "default"
                    }
                    className="text-lg px-4 py-2"
                  >
                    {selectedOrder.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Customer Information</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center gap-3">
                        <User className="h-5 w-5 text-muted-foreground" />
                        <span className="font-medium">{selectedOrder.customer}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Phone className="h-5 w-5 text-muted-foreground" />
                        <span>{selectedOrder.phone}</span>
                      </div>
                      <div className="flex items-start gap-3">
                        <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                        <span>{selectedOrder.address}</span>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Order Summary</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex justify-between">
                        <span>Estimated Time:</span>
                        <span className="font-medium">{selectedOrder.estimatedTime}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Payment Method:</span>
                        <span className="font-medium">Cash on Delivery</span>
                      </div>
                      <div className="flex justify-between text-lg font-bold text-primary pt-2 border-t">
                        <span>Total:</span>
                        <span>TZS {selectedOrder.total}</span>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Order Items</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {selectedOrder.items.map((item, index) => (
                        <div key={index} className="flex justify-between items-center py-2 border-b last:border-b-0">
                          <span>{item}</span>
                          <span className="font-medium">TZS 15,000</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <div className="flex flex-wrap gap-3 pt-4">
                  {selectedOrder.status === "new" && (
                    <>
                      <Button className="gap-2" onClick={() => handleAcceptOrder(selectedOrder.id)}>
                        <Check className="h-4 w-4" />
                        Accept Order
                      </Button>
                      <Button
                        variant="destructive"
                        className="gap-2"
                        onClick={() => handleRejectOrder(selectedOrder.id)}
                      >
                        <X className="h-4 w-4" />
                        Reject Order
                      </Button>
                    </>
                  )}
                  {selectedOrder.status === "preparing" && (
                    <Button onClick={() => handleMarkReady(selectedOrder.id)}>Mark Ready for Delivery</Button>
                  )}
                  {selectedOrder.status === "ready" && (
                    <Button onClick={() => handleMarkDelivered(selectedOrder.id)}>Mark as Delivered</Button>
                  )}
                  <Button variant="outline">Contact Customer</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row">
          {/* Sidebar */}
          <aside className="w-full lg:w-64 border-b lg:border-r lg:border-b-0 bg-card/30 p-4 lg:p-6">
            <nav className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-x-visible">
              <Button
                variant={activeTab === "overview" ? "default" : "ghost"}
                className="flex-shrink-0 lg:w-full justify-start gap-3"
                onClick={() => setActiveTab("overview")}
              >
                <BarChart3 className="h-5 w-5" />
                <span className="hidden sm:inline">Overview</span>
              </Button>
              <Button
                variant={activeTab === "orders" ? "default" : "ghost"}
                className="flex-shrink-0 lg:w-full justify-start gap-3"
                onClick={() => setActiveTab("orders")}
              >
                <ShoppingCart className="h-5 w-5" />
                <span className="hidden sm:inline">Orders</span>
              </Button>
              <Button
                variant={activeTab === "menu" ? "default" : "ghost"}
                className="flex-shrink-0 lg:w-full justify-start gap-3"
                onClick={() => setActiveTab("menu")}
              >
                <ChefHat className="h-5 w-5" />
                <span className="hidden sm:inline">Menu</span>
              </Button>
              <Button
                variant={activeTab === "profile" ? "default" : "ghost"}
                className="flex-shrink-0 lg:w-full justify-start gap-3"
                onClick={() => setActiveTab("profile")}
              >
                <Users className="h-5 w-5" />
                <span className="hidden sm:inline">Profile</span>
              </Button>
              <Button
                variant={activeTab === "locations" ? "default" : "ghost"}
                className="flex-shrink-0 lg:w-full justify-start gap-3"
                onClick={() => setActiveTab("locations")}
              >
                <Navigation className="h-5 w-5" />
                <span className="hidden sm:inline">Locations</span>
              </Button>
              <Button
                variant={activeTab === "hours" ? "default" : "ghost"}
                className="flex-shrink-0 lg:w-full justify-start gap-3"
                onClick={() => setActiveTab("hours")}
              >
                <Clock className="h-5 w-5" />
                <span className="hidden sm:inline">Hours</span>
              </Button>
              <Button
                variant={activeTab === "settings" ? "default" : "ghost"}
                className="flex-shrink-0 lg:w-full justify-start gap-3"
                onClick={() => setActiveTab("settings")}
              >
                <Settings className="h-5 w-5" />
                <span className="hidden sm:inline">Settings</span>
              </Button>
            </nav>
          </aside>

          {/* Main Content */}
          <main className="flex-1 p-4 lg:p-6">
            {activeTab === "overview" && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-space-grotesk text-2xl md:text-3xl font-bold">Dashboard Overview</h2>
                  <p className="text-muted-foreground">
                    Welcome back! Here's what's happening with your restaurant today.
                  </p>
                </div>

                {/* Stats Cards */}
                <div className="grid gap-4 md:gap-6 grid-cols-2 lg:grid-cols-4">
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                      <DollarSign className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-xl md:text-2xl font-bold">TZS 6,835,200</div>
                      <p className="text-xs text-muted-foreground">
                        <span className="text-primary">+12.5%</span> from yesterday
                      </p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Orders Today</CardTitle>
                      <ShoppingCart className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-xl md:text-2xl font-bold">47</div>
                      <p className="text-xs text-muted-foreground">
                        <span className="text-primary">+8</span> from yesterday
                      </p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Avg. Order Value</CardTitle>
                      <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-xl md:text-2xl font-bold">TZS 145,200</div>
                      <p className="text-xs text-muted-foreground">
                        <span className="text-primary">+2.1%</span> from yesterday
                      </p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Customer Rating</CardTitle>
                      <Star className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-xl md:text-2xl font-bold">4.8</div>
                      <p className="text-xs text-muted-foreground">Based on 127 reviews</p>
                    </CardContent>
                  </Card>
                </div>

                {/* Recent Orders */}
                <Card>
                  <CardHeader>
                    <CardTitle>Recent Orders</CardTitle>
                    <CardDescription>Latest orders from your restaurant</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {orders.slice(0, 3).map((order) => (
                        <div
                          key={order.id}
                          className="flex flex-col md:flex-row md:items-center justify-between rounded-lg border p-4 gap-4"
                        >
                          <div className="space-y-1 flex-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="font-medium">{order.id}</span>
                              <Badge
                                variant={
                                  order.status === "preparing"
                                    ? "secondary"
                                    : order.status === "ready"
                                      ? "default"
                                      : order.status === "new"
                                        ? "outline"
                                        : "destructive"
                                }
                              >
                                {order.status}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">{order.customer}</p>
                            <p className="text-sm">{order.items.join(", ")}</p>
                          </div>
                          <div className="text-left md:text-right">
                            <p className="font-medium">TZS {order.total}</p>
                            <p className="text-sm text-muted-foreground">{order.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === "orders" && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-space-grotesk text-2xl md:text-3xl font-bold">Order Management</h2>
                  <p className="text-muted-foreground">Track and manage all incoming orders</p>
                </div>

                <Tabs defaultValue="active" className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="active">Active Orders</TabsTrigger>
                    <TabsTrigger value="completed">Completed</TabsTrigger>
                    <TabsTrigger value="rejected">Rejected</TabsTrigger>
                  </TabsList>
                  <TabsContent value="active" className="space-y-4">
                    {orders
                      .filter((order) => ["new", "preparing", "ready"].includes(order.status))
                      .map((order) => (
                        <Card key={order.id}>
                          <CardHeader>
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                              <div className="flex items-center gap-3">
                                <CardTitle className="text-lg">{order.id}</CardTitle>
                                <Badge
                                  variant={
                                    order.status === "new"
                                      ? "outline"
                                      : order.status === "preparing"
                                        ? "secondary"
                                        : "default"
                                  }
                                >
                                  {order.status}
                                </Badge>
                              </div>
                              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Clock className="h-4 w-4" />
                                {order.estimatedTime}
                              </div>
                            </div>
                            <CardDescription>{order.time}</CardDescription>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-4">
                              <div className="grid gap-4 md:grid-cols-2">
                                <div>
                                  <h4 className="font-medium mb-2">Customer Details:</h4>
                                  <div className="space-y-1 text-sm">
                                    <p className="font-medium">{order.customer}</p>
                                    <div className="flex items-center gap-2 text-muted-foreground">
                                      <Phone className="h-4 w-4" />
                                      {order.phone}
                                    </div>
                                    <div className="flex items-center gap-2 text-muted-foreground">
                                      <MapPin className="h-4 w-4" />
                                      {order.address}
                                    </div>
                                  </div>
                                </div>
                                <div>
                                  <h4 className="font-medium mb-2">Order Items:</h4>
                                  <ul className="space-y-1">
                                    {order.items.map((item, index) => (
                                      <li key={index} className="text-sm text-muted-foreground">
                                        • {item}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>
                              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-4 border-t">
                                <span className="text-lg md:text-xl font-bold text-primary">TZS {order.total}</span>
                                <div className="flex flex-wrap gap-2">
                                  {order.status === "new" && (
                                    <>
                                      <Button size="sm" className="gap-2" onClick={() => handleAcceptOrder(order.id)}>
                                        <Check className="h-4 w-4" />
                                        Accept Order
                                      </Button>
                                      <Button
                                        variant="destructive"
                                        size="sm"
                                        className="gap-2"
                                        onClick={() => handleRejectOrder(order.id)}
                                      >
                                        <X className="h-4 w-4" />
                                        Reject
                                      </Button>
                                    </>
                                  )}
                                  {order.status === "preparing" && (
                                    <Button size="sm" onClick={() => handleMarkReady(order.id)}>
                                      Mark Ready
                                    </Button>
                                  )}
                                  {order.status === "ready" && (
                                    <Button size="sm" onClick={() => handleMarkDelivered(order.id)}>
                                      Mark Delivered
                                    </Button>
                                  )}
                                  <Button variant="outline" size="sm" onClick={() => handleViewOrderDetails(order)}>
                                    <Eye className="h-4 w-4 mr-2" />
                                    View Details
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                  </TabsContent>
                  <TabsContent value="completed">
                    <Card>
                      <CardContent className="flex items-center justify-center py-12">
                        <p className="text-muted-foreground">No completed orders to display</p>
                      </CardContent>
                    </Card>
                  </TabsContent>
                  <TabsContent value="rejected">
                    <Card>
                      <CardContent className="flex items-center justify-center py-12">
                        <p className="text-muted-foreground">No rejected orders to display</p>
                      </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>
              </div>
            )}

            {activeTab === "menu" && (
              <div className="space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h2 className="font-space-grotesk text-2xl md:text-3xl font-bold">Menu Management</h2>
                    <p className="text-muted-foreground">Manage your restaurant's menu items and categories</p>
                  </div>
                  <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                    <DialogTrigger asChild>
                      <Button className="gap-2">
                        <Plus className="h-4 w-4" />
                        Add Menu Item
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px]">
                      <DialogHeader>
                        <DialogTitle>Add New Menu Item</DialogTitle>
                        <DialogDescription>
                          Add a new item to your restaurant menu. Fill in all the details below.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                          <Label htmlFor="name">Item Name *</Label>
                          <Input
                            id="name"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="Enter item name"
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="category">Category *</Label>
                          <Select
                            value={formData.category}
                            onValueChange={(value) => setFormData({ ...formData, category: value })}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select category" />
                            </SelectTrigger>
                            <SelectContent>
                              {categories.map((category) => (
                                <SelectItem key={category} value={category}>
                                  {category}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="price">Price (TZS) *</Label>
                          <Input
                            id="price"
                            value={formData.price}
                            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                            placeholder="Enter price without TZS"
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="description">Description</Label>
                          <Textarea
                            id="description"
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            placeholder="Enter item description"
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="status">Status</Label>
                          <Select
                            value={formData.status}
                            onValueChange={(value: "available" | "out-of-stock") =>
                              setFormData({ ...formData, status: value })
                            }
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="available">Available</SelectItem>
                              <SelectItem value="out-of-stock">Out of Stock</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <DialogFooter>
                        <Button type="submit" onClick={handleAddProduct}>
                          Add Item
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>

                <div className="flex gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search menu items..."
                      className="pl-10"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid gap-4 md:gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                  {filteredMenuItems.map((item) => (
                    <Card key={item.id} className="overflow-hidden">
                      <div className="aspect-video overflow-hidden">
                        <img
                          src={item.image || "/placeholder.svg"}
                          alt={item.name}
                          className="h-full w-full object-cover transition-transform hover:scale-105"
                        />
                      </div>
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle className="text-base md:text-lg">{item.name}</CardTitle>
                            <CardDescription>{item.category}</CardDescription>
                          </div>
                          <Badge variant={item.status === "available" ? "default" : "secondary"}>
                            {item.status === "available" ? "Available" : "Out of Stock"}
                          </Badge>
                        </div>
                        {item.description && <p className="text-sm text-muted-foreground mt-2">{item.description}</p>}
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-between">
                          <span className="text-lg md:text-2xl font-bold text-primary">TZS {item.price}</span>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm" onClick={() => openEditDialog(item)}>
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm" onClick={() => handleDeleteProduct(item.id)}>
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
                  <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                      <DialogTitle>Edit Menu Item</DialogTitle>
                      <DialogDescription>Update the details of your menu item.</DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="grid gap-2">
                        <Label htmlFor="edit-name">Item Name *</Label>
                        <Input
                          id="edit-name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Enter item name"
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="edit-category">Category *</Label>
                        <Select
                          value={formData.category}
                          onValueChange={(value) => setFormData({ ...formData, category: value })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                          <SelectContent>
                            {categories.map((category) => (
                              <SelectItem key={category} value={category}>
                                {category}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="edit-price">Price (TZS) *</Label>
                        <Input
                          id="edit-price"
                          value={formData.price}
                          onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                          placeholder="Enter price without TZS"
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="edit-description">Description</Label>
                        <Textarea
                          id="edit-description"
                          value={formData.description}
                          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                          placeholder="Enter item description"
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="edit-status">Status</Label>
                        <Select
                          value={formData.status}
                          onValueChange={(value: "available" | "out-of-stock") =>
                            setFormData({ ...formData, status: value })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="available">Available</SelectItem>
                            <SelectItem value="out-of-stock">Out of Stock</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <DialogFooter>
                      <Button type="submit" onClick={handleEditProduct}>
                        Update Item
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            )}

            {activeTab === "locations" && (
              <div className="space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h2 className="font-space-grotesk text-2xl md:text-3xl font-bold">Location Management</h2>
                    <p className="text-muted-foreground">Manage your delivery zones and service areas</p>
                  </div>
                  <Dialog open={isAddZoneDialogOpen} onOpenChange={setIsAddZoneDialogOpen}>
                    <DialogTrigger asChild>
                      <Button className="gap-2">
                        <Plus className="h-4 w-4" />
                        Add Delivery Zone
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px]">
                      <DialogHeader>
                        <DialogTitle>Add New Delivery Zone</DialogTitle>
                        <DialogDescription>
                          Create a new delivery zone with specific areas and pricing.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                          <Label htmlFor="zone-name">Zone Name *</Label>
                          <Input
                            id="zone-name"
                            value={zoneFormData.name}
                            onChange={(e) => setZoneFormData({ ...zoneFormData, name: e.target.value })}
                            placeholder="e.g., City Center, Northern Suburbs"
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="zone-areas">Areas (comma-separated) *</Label>
                          <Textarea
                            id="zone-areas"
                            value={zoneFormData.areas}
                            onChange={(e) => setZoneFormData({ ...zoneFormData, areas: e.target.value })}
                            placeholder="e.g., Kariakoo, Ilala, Upanga, Kisutu"
                            rows={3}
                          />
                        </div>
                        <div className="grid gap-4 md:grid-cols-2">
                          <div className="grid gap-2">
                            <Label htmlFor="zone-delivery-fee">Delivery Fee (TZS) *</Label>
                            <Input
                              id="zone-delivery-fee"
                              value={zoneFormData.deliveryFee}
                              onChange={(e) => setZoneFormData({ ...zoneFormData, deliveryFee: e.target.value })}
                              placeholder="5,000"
                            />
                          </div>
                          <div className="grid gap-2">
                            <Label htmlFor="zone-minimum-order">Minimum Order (TZS) *</Label>
                            <Input
                              id="zone-minimum-order"
                              value={zoneFormData.minimumOrder}
                              onChange={(e) => setZoneFormData({ ...zoneFormData, minimumOrder: e.target.value })}
                              placeholder="15,000"
                            />
                          </div>
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="zone-estimated-time">Estimated Delivery Time</Label>
                          <Input
                            id="zone-estimated-time"
                            value={zoneFormData.estimatedTime}
                            onChange={(e) => setZoneFormData({ ...zoneFormData, estimatedTime: e.target.value })}
                            placeholder="30-45 minutes"
                          />
                        </div>
                        <div className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            id="zone-active"
                            checked={zoneFormData.isActive}
                            onChange={(e) => setZoneFormData({ ...zoneFormData, isActive: e.target.checked })}
                            className="rounded border-gray-300"
                          />
                          <Label htmlFor="zone-active">Active Zone</Label>
                        </div>
                      </div>
                      <DialogFooter>
                        <Button type="submit" onClick={handleAddZone}>
                          Add Zone
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>

                {/* Restaurant Location */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MapPin className="h-5 w-5" />
                      Restaurant Location
                    </CardTitle>
                    <CardDescription>Your main restaurant location and coordinates</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <Label className="text-sm font-medium">Address</Label>
                        <p className="text-sm text-muted-foreground">{businessProfile.address}</p>
                        <p className="text-sm text-muted-foreground">
                          {businessProfile.city}, {businessProfile.region}
                        </p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Coordinates</Label>
                        <p className="text-sm text-muted-foreground">
                          Lat: {businessProfile.latitude}, Lng: {businessProfile.longitude}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4">
                      <Label className="text-sm font-medium mb-2 block">Location Map</Label>
                      <div className="relative h-64 bg-gradient-to-br from-orange-100 to-orange-200 rounded-lg border overflow-hidden">
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="text-center space-y-2">
                            <Map className="h-12 w-12 text-orange-600 mx-auto" />
                            <div className="space-y-1">
                              <p className="font-medium text-orange-800">{businessProfile.restaurantName}</p>
                              <p className="text-sm text-orange-600">{businessProfile.address}</p>
                              <p className="text-xs text-orange-500">
                                {businessProfile.latitude}, {businessProfile.longitude}
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-2 text-xs">
                          <div className="flex items-center gap-1">
                            <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                            <span>Delivery Radius: {businessProfile.deliveryRadius}km</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="grid gap-4 md:grid-cols-3">
                      <div>
                        <Label className="text-sm font-medium">Delivery Radius</Label>
                        <p className="text-sm text-muted-foreground">{businessProfile.deliveryRadius} km</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Base Delivery Fee</Label>
                        <p className="text-sm text-muted-foreground">TZS {businessProfile.deliveryFee}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Base Minimum Order</Label>
                        <p className="text-sm text-muted-foreground">TZS {businessProfile.minimumOrder}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Delivery Zones */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Delivery Zones</h3>
                  <div className="grid gap-4">
                    {deliveryZones.map((zone) => (
                      <Card key={zone.id}>
                        <CardHeader>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <CardTitle className="text-lg">{zone.name}</CardTitle>
                              <Badge variant={zone.isActive ? "default" : "secondary"}>
                                {zone.isActive ? "Active" : "Inactive"}
                              </Badge>
                            </div>
                            <div className="flex gap-2">
                              <Button variant="outline" size="sm" onClick={() => handleToggleZone(zone.id)}>
                                {zone.isActive ? "Deactivate" : "Activate"}
                              </Button>
                              <Button variant="outline" size="sm" onClick={() => openEditZoneDialog(zone)}>
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button variant="outline" size="sm" onClick={() => handleDeleteZone(zone.id)}>
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-4">
                            <div>
                              <Label className="text-sm font-medium">Coverage Areas</Label>
                              <div className="flex flex-wrap gap-2 mt-2">
                                {zone.areas.map((area, index) => (
                                  <Badge key={index} variant="outline">
                                    {area}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                            <div className="grid gap-4 md:grid-cols-3">
                              <div>
                                <Label className="text-sm font-medium">Delivery Fee</Label>
                                <p className="text-sm font-semibold text-primary">TZS {zone.deliveryFee}</p>
                              </div>
                              <div>
                                <Label className="text-sm font-medium">Minimum Order</Label>
                                <p className="text-sm font-semibold">TZS {zone.minimumOrder}</p>
                              </div>
                              <div>
                                <Label className="text-sm font-medium">Estimated Time</Label>
                                <p className="text-sm font-semibold">{zone.estimatedTime} min</p>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* Edit Zone Dialog */}
                <Dialog open={isEditZoneDialogOpen} onOpenChange={setIsEditZoneDialogOpen}>
                  <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                      <DialogTitle>Edit Delivery Zone</DialogTitle>
                      <DialogDescription>Update the delivery zone details.</DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="grid gap-2">
                        <Label htmlFor="edit-zone-name">Zone Name *</Label>
                        <Input
                          id="edit-zone-name"
                          value={zoneFormData.name}
                          onChange={(e) => setZoneFormData({ ...zoneFormData, name: e.target.value })}
                          placeholder="e.g., City Center, Northern Suburbs"
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="edit-zone-areas">Areas (comma-separated) *</Label>
                        <Textarea
                          id="edit-zone-areas"
                          value={zoneFormData.areas}
                          onChange={(e) => setZoneFormData({ ...zoneFormData, areas: e.target.value })}
                          placeholder="e.g., Kariakoo, Ilala, Upanga, Kisutu"
                          rows={3}
                        />
                      </div>
                      <div className="grid gap-4 md:grid-cols-2">
                        <div className="grid gap-2">
                          <Label htmlFor="edit-zone-delivery-fee">Delivery Fee (TZS) *</Label>
                          <Input
                            id="edit-zone-delivery-fee"
                            value={zoneFormData.deliveryFee}
                            onChange={(e) => setZoneFormData({ ...zoneFormData, deliveryFee: e.target.value })}
                            placeholder="5,000"
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="edit-zone-minimum-order">Minimum Order (TZS) *</Label>
                          <Input
                            id="edit-zone-minimum-order"
                            value={zoneFormData.minimumOrder}
                            onChange={(e) => setZoneFormData({ ...zoneFormData, minimumOrder: e.target.value })}
                            placeholder="15,000"
                          />
                        </div>
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="edit-zone-estimated-time">Estimated Delivery Time</Label>
                        <Input
                          id="edit-zone-estimated-time"
                          value={zoneFormData.estimatedTime}
                          onChange={(e) => setZoneFormData({ ...zoneFormData, estimatedTime: e.target.value })}
                          placeholder="30-45 minutes"
                        />
                      </div>
                      <div className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          id="edit-zone-active"
                          checked={zoneFormData.isActive}
                          onChange={(e) => setZoneFormData({ ...zoneFormData, isActive: e.target.checked })}
                          className="rounded border-gray-300"
                        />
                        <Label htmlFor="edit-zone-active">Active Zone</Label>
                      </div>
                    </div>
                    <DialogFooter>
                      <Button type="submit" onClick={handleEditZone}>
                        Update Zone
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            )}

            {activeTab === "profile" && (
              <div className="space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h2 className="font-space-grotesk text-2xl md:text-3xl font-bold">Business Profile</h2>
                    <p className="text-muted-foreground">Manage your restaurant profile and settings</p>
                  </div>
                  {!isEditingProfile && (
                    <Button onClick={() => setIsEditingProfile(true)} className="gap-2">
                      <Edit className="h-4 w-4" />
                      Edit Profile
                    </Button>
                  )}
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  {/* Basic Information */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Basic Information</CardTitle>
                      <CardDescription>Restaurant details and description</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid gap-2">
                        <Label htmlFor="restaurant-name">Restaurant Name</Label>
                        {isEditingProfile ? (
                          <Input
                            id="restaurant-name"
                            value={profileFormData.restaurantName}
                            onChange={(e) => setProfileFormData({ ...profileFormData, restaurantName: e.target.value })}
                          />
                        ) : (
                          <p className="text-sm font-medium">{businessProfile.restaurantName}</p>
                        )}
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="cuisine">Cuisine Type</Label>
                        {isEditingProfile ? (
                          <Select
                            value={profileFormData.cuisine}
                            onValueChange={(value) => setProfileFormData({ ...profileFormData, cuisine: value })}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {cuisineTypes.map((cuisine) => (
                                <SelectItem key={cuisine} value={cuisine}>
                                  {cuisine}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        ) : (
                          <p className="text-sm font-medium">{businessProfile.cuisine}</p>
                        )}
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="description">Description</Label>
                        {isEditingProfile ? (
                          <Textarea
                            id="description"
                            value={profileFormData.description}
                            onChange={(e) => setProfileFormData({ ...profileFormData, description: e.target.value })}
                            rows={4}
                          />
                        ) : (
                          <p className="text-sm text-muted-foreground">{businessProfile.description}</p>
                        )}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Contact Information */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Contact Information</CardTitle>
                      <CardDescription>How customers can reach you</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid gap-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        {isEditingProfile ? (
                          <Input
                            id="phone"
                            value={profileFormData.phone}
                            onChange={(e) => setProfileFormData({ ...profileFormData, phone: e.target.value })}
                          />
                        ) : (
                          <div className="flex items-center gap-2">
                            <Phone className="h-4 w-4 text-muted-foreground" />
                            <p className="text-sm font-medium">{businessProfile.phone}</p>
                          </div>
                        )}
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="email">Email Address</Label>
                        {isEditingProfile ? (
                          <Input
                            id="email"
                            type="email"
                            value={profileFormData.email}
                            onChange={(e) => setProfileFormData({ ...profileFormData, email: e.target.value })}
                          />
                        ) : (
                          <div className="flex items-center gap-2">
                            <Mail className="h-4 w-4 text-muted-foreground" />
                            <p className="text-sm font-medium">{businessProfile.email}</p>
                          </div>
                        )}
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="website">Website</Label>
                        {isEditingProfile ? (
                          <Input
                            id="website"
                            value={profileFormData.website}
                            onChange={(e) => setProfileFormData({ ...profileFormData, website: e.target.value })}
                          />
                        ) : (
                          <div className="flex items-center gap-2">
                            <Globe className="h-4 w-4 text-muted-foreground" />
                            <p className="text-sm font-medium">{businessProfile.website}</p>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Location Information */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Location Information</CardTitle>
                      <CardDescription>Restaurant address and location details</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid gap-2">
                        <Label htmlFor="address">Street Address</Label>
                        {isEditingProfile ? (
                          <Input
                            id="address"
                            value={profileFormData.address}
                            onChange={(e) => setProfileFormData({ ...profileFormData, address: e.target.value })}
                          />
                        ) : (
                          <p className="text-sm font-medium">{businessProfile.address}</p>
                        )}
                      </div>
                      <div className="grid gap-4 md:grid-cols-2">
                        <div className="grid gap-2">
                          <Label htmlFor="city">City</Label>
                          {isEditingProfile ? (
                            <Input
                              id="city"
                              value={profileFormData.city}
                              onChange={(e) => setProfileFormData({ ...profileFormData, city: e.target.value })}
                            />
                          ) : (
                            <p className="text-sm font-medium">{businessProfile.city}</p>
                          )}
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="region">Region</Label>
                          {isEditingProfile ? (
                            <Select
                              value={profileFormData.region}
                              onValueChange={(value) => setProfileFormData({ ...profileFormData, region: value })}
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                {regions.map((region) => (
                                  <SelectItem key={region} value={region}>
                                    {region}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          ) : (
                            <p className="text-sm font-medium">{businessProfile.region}</p>
                          )}
                        </div>
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="postal-code">Postal Code</Label>
                        {isEditingProfile ? (
                          <Input
                            id="postal-code"
                            value={profileFormData.postalCode}
                            onChange={(e) => setProfileFormData({ ...profileFormData, postalCode: e.target.value })}
                          />
                        ) : (
                          <p className="text-sm font-medium">{businessProfile.postalCode}</p>
                        )}
                      </div>
                      <div className="grid gap-4 md:grid-cols-2">
                        <div className="grid gap-2">
                          <Label htmlFor="latitude">Latitude</Label>
                          {isEditingProfile ? (
                            <Input
                              id="latitude"
                              value={profileFormData.latitude}
                              onChange={(e) => setProfileFormData({ ...profileFormData, latitude: e.target.value })}
                              placeholder="-6.7924"
                            />
                          ) : (
                            <p className="text-sm font-medium">{businessProfile.latitude}</p>
                          )}
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="longitude">Longitude</Label>
                          {isEditingProfile ? (
                            <Input
                              id="longitude"
                              value={profileFormData.longitude}
                              onChange={(e) => setProfileFormData({ ...profileFormData, longitude: e.target.value })}
                              placeholder="39.2083"
                            />
                          ) : (
                            <p className="text-sm font-medium">{businessProfile.longitude}</p>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Delivery Settings */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Delivery Settings</CardTitle>
                      <CardDescription>Configure your delivery options and pricing</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid gap-2">
                        <Label htmlFor="delivery-radius">Delivery Radius (km)</Label>
                        {isEditingProfile ? (
                          <Input
                            id="delivery-radius"
                            value={profileFormData.deliveryRadius}
                            onChange={(e) => setProfileFormData({ ...profileFormData, deliveryRadius: e.target.value })}
                          />
                        ) : (
                          <p className="text-sm font-medium">{businessProfile.deliveryRadius} km</p>
                        )}
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="minimum-order">Minimum Order (TZS)</Label>
                        {isEditingProfile ? (
                          <Input
                            id="minimum-order"
                            value={profileFormData.minimumOrder}
                            onChange={(e) => setProfileFormData({ ...profileFormData, minimumOrder: e.target.value })}
                          />
                        ) : (
                          <p className="text-sm font-medium">TZS {businessProfile.minimumOrder}</p>
                        )}
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="delivery-fee">Delivery Fee (TZS)</Label>
                        {isEditingProfile ? (
                          <Input
                            id="delivery-fee"
                            value={profileFormData.deliveryFee}
                            onChange={(e) => setProfileFormData({ ...profileFormData, deliveryFee: e.target.value })}
                          />
                        ) : (
                          <p className="text-sm font-medium">TZS {businessProfile.deliveryFee}</p>
                        )}
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="delivery-time">Estimated Delivery Time (minutes)</Label>
                        {isEditingProfile ? (
                          <Input
                            id="delivery-time"
                            value={profileFormData.estimatedDeliveryTime}
                            onChange={(e) =>
                              setProfileFormData({ ...profileFormData, estimatedDeliveryTime: e.target.value })
                            }
                          />
                        ) : (
                          <p className="text-sm font-medium">{businessProfile.estimatedDeliveryTime} minutes</p>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {isEditingProfile && (
                  <div className="flex justify-end gap-4">
                    <Button variant="outline" onClick={handleCancelProfileEdit}>
                      Cancel
                    </Button>
                    <Button onClick={handleSaveProfile} className="gap-2">
                      <Save className="h-4 w-4" />
                      Save Changes
                    </Button>
                  </div>
                )}
              </div>
            )}

            {activeTab === "hours" && (
              <div className="space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h2 className="font-space-grotesk text-2xl md:text-3xl font-bold">Business Hours</h2>
                    <p className="text-muted-foreground">Manage your restaurant operating hours and schedule</p>
                  </div>
                  {!isEditingHours && (
                    <Button onClick={() => setIsEditingHours(true)} className="gap-2">
                      <Edit className="h-4 w-4" />
                      Edit Hours
                    </Button>
                  )}
                </div>

                {/* Current Status */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <div className={`h-3 w-3 rounded-full ${status.isOpen ? "bg-green-500" : "bg-red-500"}`} />
                      Current Status
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-lg font-semibold">{status.isOpen ? "Open" : "Closed"}</p>
                        <p className="text-sm text-muted-foreground">{status.message}</p>
                      </div>
                      <Badge variant={status.isOpen ? "default" : "secondary"}>
                        {status.isOpen ? "Currently Open" : "Currently Closed"}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>

                {/* Weekly Schedule */}
                <Card>
                  <CardHeader>
                    <CardTitle>Weekly Schedule</CardTitle>
                    <CardDescription>Set your operating hours for each day of the week</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {(isEditingHours ? hoursFormData : businessHours).map((dayHours) => (
                        <div
                          key={dayHours.id}
                          className="flex flex-col md:flex-row md:items-center gap-4 p-4 border rounded-lg"
                        >
                          <div className="flex items-center gap-4 md:w-32">
                            {isEditingHours && (
                              <input
                                type="checkbox"
                                checked={dayHours.isOpen}
                                onChange={() => toggleDayOpen(dayHours.id)}
                                className="rounded border-gray-300"
                              />
                            )}
                            <div>
                              <p className="font-medium">{dayHours.day}</p>
                              {!isEditingHours && (
                                <Badge variant={dayHours.isOpen ? "default" : "secondary"} className="text-xs">
                                  {dayHours.isOpen ? "Open" : "Closed"}
                                </Badge>
                              )}
                            </div>
                          </div>

                          {dayHours.isOpen ? (
                            <div className="flex-1 grid gap-4 md:grid-cols-4">
                              <div className="grid gap-2">
                                <Label className="text-sm">Open Time</Label>
                                {isEditingHours ? (
                                  <Input
                                    type="time"
                                    value={dayHours.openTime}
                                    onChange={(e) => updateHourField(dayHours.id, "openTime", e.target.value)}
                                  />
                                ) : (
                                  <p className="text-sm font-medium">{formatTime(dayHours.openTime)}</p>
                                )}
                              </div>
                              <div className="grid gap-2">
                                <Label className="text-sm">Close Time</Label>
                                {isEditingHours ? (
                                  <Input
                                    type="time"
                                    value={dayHours.closeTime}
                                    onChange={(e) => updateHourField(dayHours.id, "closeTime", e.target.value)}
                                  />
                                ) : (
                                  <p className="text-sm font-medium">{formatTime(dayHours.closeTime)}</p>
                                )}
                              </div>
                              <div className="grid gap-2">
                                <Label className="text-sm">Break Start</Label>
                                {isEditingHours ? (
                                  <Input
                                    type="time"
                                    value={dayHours.breakStart || ""}
                                    onChange={(e) => updateHourField(dayHours.id, "breakStart", e.target.value)}
                                  />
                                ) : (
                                  <p className="text-sm font-medium">
                                    {dayHours.breakStart ? formatTime(dayHours.breakStart) : "No break"}
                                  </p>
                                )}
                              </div>
                              <div className="grid gap-2">
                                <Label className="text-sm">Break End</Label>
                                {isEditingHours ? (
                                  <Input
                                    type="time"
                                    value={dayHours.breakEnd || ""}
                                    onChange={(e) => updateHourField(dayHours.id, "breakEnd", e.target.value)}
                                  />
                                ) : (
                                  <p className="text-sm font-medium">
                                    {dayHours.breakEnd ? formatTime(dayHours.breakEnd) : "No break"}
                                  </p>
                                )}
                              </div>
                            </div>
                          ) : (
                            <div className="flex-1">
                              <p className="text-sm text-muted-foreground">Closed all day</p>
                            </div>
                          )}

                          {dayHours.isSpecialHours && (
                            <div className="md:w-48">
                              <Badge variant="outline" className="text-xs">
                                Special Hours
                              </Badge>
                              {dayHours.specialNote && (
                                <p className="text-xs text-muted-foreground mt-1">{dayHours.specialNote}</p>
                              )}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Quick Actions */}
                <Card>
                  <CardHeader>
                    <CardTitle>Quick Actions</CardTitle>
                    <CardDescription>Common schedule templates and actions</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 md:grid-cols-3">
                      <Button
                        variant="outline"
                        onClick={() => {
                          const standardHours = hoursFormData.map((hour) => ({
                            ...hour,
                            isOpen: hour.day !== "Sunday",
                            openTime: "09:00",
                            closeTime: "21:00",
                            breakStart: "",
                            breakEnd: "",
                          }))
                          setHoursFormData(standardHours)
                        }}
                        disabled={!isEditingHours}
                      >
                        Standard Hours (9AM-9PM)
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => {
                          const extendedHours = hoursFormData.map((hour) => ({
                            ...hour,
                            isOpen: true,
                            openTime: "08:00",
                            closeTime: hour.day === "Friday" || hour.day === "Saturday" ? "23:00" : "22:00",
                            breakStart: "",
                            breakEnd: "",
                          }))
                          setHoursFormData(extendedHours)
                        }}
                        disabled={!isEditingHours}
                      >
                        Extended Hours
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => {
                          const allDayHours = hoursFormData.map((hour) => ({
                            ...hour,
                            isOpen: true,
                            openTime: "00:00",
                            closeTime: "23:59",
                            breakStart: "",
                            breakEnd: "",
                          }))
                          setHoursFormData(allDayHours)
                        }}
                        disabled={!isEditingHours}
                      >
                        24/7 Service
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {isEditingHours && (
                  <div className="flex justify-end gap-4">
                    <Button variant="outline" onClick={handleCancelHoursEdit}>
                      Cancel
                    </Button>
                    <Button onClick={handleSaveHours} className="gap-2">
                      <Save className="h-4 w-4" />
                      Save Hours
                    </Button>
                  </div>
                )}
              </div>
            )}

            {activeTab === "settings" && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-space-grotesk text-2xl md:text-3xl font-bold">Settings</h2>
                  <p className="text-muted-foreground">Manage your account and application preferences</p>
                </div>

                <Tabs defaultValue="account" className="w-full">
                  <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="account">Account</TabsTrigger>
                    <TabsTrigger value="notifications">Notifications</TabsTrigger>
                    <TabsTrigger value="payments">Payments</TabsTrigger>
                    <TabsTrigger value="security">Security</TabsTrigger>
                  </TabsList>

                  <TabsContent value="account" className="space-y-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <User className="h-5 w-5" />
                          Account Information
                        </CardTitle>
                        <CardDescription>Update your personal and business account details</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid gap-4 md:grid-cols-2">
                          <div className="space-y-2">
                            <Label htmlFor="owner-name">Owner Name</Label>
                            <Input id="owner-name" defaultValue="John Doe" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="owner-email">Email Address</Label>
                            <Input id="owner-email" type="email" defaultValue="john@example.com" />
                          </div>
                        </div>
                        <div className="grid gap-4 md:grid-cols-2">
                          <div className="space-y-2">
                            <Label htmlFor="owner-phone">Phone Number</Label>
                            <Input id="owner-phone" defaultValue="+255 123 456 789" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="language">Language</Label>
                            <Select defaultValue="en">
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="en">English</SelectItem>
                                <SelectItem value="sw">Swahili</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="timezone">Timezone</Label>
                          <Select defaultValue="eat">
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="eat">East Africa Time (EAT)</SelectItem>
                              <SelectItem value="utc">UTC</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <Button>Save Changes</Button>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="notifications" className="space-y-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Bell className="h-5 w-5" />
                          Notification Preferences
                        </CardTitle>
                        <CardDescription>Choose how you want to be notified about orders and updates</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                              <Label>New Orders</Label>
                              <p className="text-sm text-muted-foreground">Get notified when new orders arrive</p>
                            </div>
                            <Switch defaultChecked />
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                              <Label>Order Updates</Label>
                              <p className="text-sm text-muted-foreground">Notifications for order status changes</p>
                            </div>
                            <Switch defaultChecked />
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                              <Label>Payment Notifications</Label>
                              <p className="text-sm text-muted-foreground">Get notified about payment confirmations</p>
                            </div>
                            <Switch defaultChecked />
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="space-y-0.5">
                              <Label>Marketing Updates</Label>
                              <p className="text-sm text-muted-foreground">Receive tips and promotional content</p>
                            </div>
                            <Switch />
                          </div>
                        </div>

                        <div className="space-y-4 pt-4 border-t">
                          <h4 className="font-medium">Notification Methods</h4>
                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <Smartphone className="h-4 w-4" />
                                <Label>Push Notifications</Label>
                              </div>
                              <Switch defaultChecked />
                            </div>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <Mail className="h-4 w-4" />
                                <Label>Email Notifications</Label>
                              </div>
                              <Switch defaultChecked />
                            </div>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <Phone className="h-4 w-4" />
                                <Label>SMS Notifications</Label>
                              </div>
                              <Switch />
                            </div>
                          </div>
                        </div>
                        <Button>Save Preferences</Button>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="payments" className="space-y-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <CreditCard className="h-5 w-5" />
                          Payment Settings
                        </CardTitle>
                        <CardDescription>Manage your payment methods and payout preferences</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        <div className="space-y-4">
                          <div>
                            <Label className="text-base font-medium">Accepted Payment Methods</Label>
                            <p className="text-sm text-muted-foreground mb-3">
                              Choose which payment methods to accept from customers
                            </p>
                            <div className="space-y-3">
                              <div className="flex items-center justify-between">
                                <Label>Cash on Delivery</Label>
                                <Switch defaultChecked />
                              </div>
                              <div className="flex items-center justify-between">
                                <Label>Mobile Money (M-Pesa, Tigo Pesa)</Label>
                                <Switch defaultChecked />
                              </div>
                              <div className="flex items-center justify-between">
                                <Label>Bank Transfer</Label>
                                <Switch />
                              </div>
                              <div className="flex items-center justify-between">
                                <Label>Credit/Debit Cards</Label>
                                <Switch />
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-4 pt-4 border-t">
                          <div>
                            <Label className="text-base font-medium">Payout Information</Label>
                            <p className="text-sm text-muted-foreground mb-3">
                              Where you want to receive your earnings
                            </p>
                            <div className="grid gap-4 md:grid-cols-2">
                              <div className="space-y-2">
                                <Label htmlFor="bank-name">Bank Name</Label>
                                <Input id="bank-name" placeholder="e.g., CRDB Bank" />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="account-number">Account Number</Label>
                                <Input id="account-number" placeholder="Account number" />
                              </div>
                            </div>
                            <div className="space-y-2 mt-4">
                              <Label htmlFor="mobile-money">Mobile Money Number</Label>
                              <Input id="mobile-money" placeholder="+255 123 456 789" />
                            </div>
                          </div>
                        </div>
                        <Button>Update Payment Settings</Button>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="security" className="space-y-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Shield className="h-5 w-5" />
                          Security Settings
                        </CardTitle>
                        <CardDescription>Manage your account security and privacy settings</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        <div className="space-y-4">
                          <div>
                            <Label className="text-base font-medium">Change Password</Label>
                            <p className="text-sm text-muted-foreground mb-3">Update your account password</p>
                            <div className="space-y-3 max-w-md">
                              <div className="space-y-2">
                                <Label htmlFor="current-password">Current Password</Label>
                                <Input id="current-password" type="password" />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="new-password">New Password</Label>
                                <Input id="new-password" type="password" />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="confirm-password">Confirm New Password</Label>
                                <Input id="confirm-password" type="password" />
                              </div>
                              <Button>Update Password</Button>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-4 pt-4 border-t">
                          <div>
                            <Label className="text-base font-medium">Two-Factor Authentication</Label>
                            <p className="text-sm text-muted-foreground mb-3">
                              Add an extra layer of security to your account
                            </p>
                            <div className="flex items-center justify-between">
                              <div>
                                <Label>Enable 2FA via SMS</Label>
                                <p className="text-sm text-muted-foreground">
                                  Receive verification codes via text message
                                </p>
                              </div>
                              <Switch />
                            </div>
                          </div>
                        </div>

                        <div className="space-y-4 pt-4 border-t">
                          <div>
                            <Label className="text-base font-medium">Privacy Settings</Label>
                            <p className="text-sm text-muted-foreground mb-3">
                              Control your data and privacy preferences
                            </p>
                            <div className="space-y-3">
                              <div className="flex items-center justify-between">
                                <div>
                                  <Label>Share Analytics Data</Label>
                                  <p className="text-sm text-muted-foreground">
                                    Help improve our service with anonymous usage data
                                  </p>
                                </div>
                                <Switch defaultChecked />
                              </div>
                              <div className="flex items-center justify-between">
                                <div>
                                  <Label>Marketing Communications</Label>
                                  <p className="text-sm text-muted-foreground">
                                    Receive promotional emails and updates
                                  </p>
                                </div>
                                <Switch />
                              </div>
                            </div>
                          </div>
                        </div>
                        <Button>Save Security Settings</Button>
                      </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>
              </div>
            )}
          </main>
        </div>
      )}
    </div>
  )
}
