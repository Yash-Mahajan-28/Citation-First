"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Download,
  Save,
  History,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Calculator,
  FileSpreadsheet,
  GitCompare,
  Plus,
  Trash2,
} from "lucide-react"

interface BoQItem {
  id: string
  item: string
  description: string
  unit: string
  originalQty: number
  qty: number
  originalRate: number
  rate: number
  amount: number
  category: string
}

const initialBoQData: BoQItem[] = [
  {
    id: "1",
    item: "EXC-001",
    description: "Excavation work for foundation",
    unit: "cum",
    originalQty: 2500,
    qty: 2500,
    originalRate: 450,
    rate: 450,
    amount: 1125000,
    category: "Excavation",
  },
  {
    id: "2",
    item: "CON-001",
    description: "M25 grade concrete work",
    unit: "cum",
    originalQty: 1200,
    qty: 1200,
    originalRate: 3200,
    rate: 3200,
    amount: 3840000,
    category: "Concrete",
  },
  {
    id: "3",
    item: "STL-001",
    description: "Steel reinforcement TMT bars",
    unit: "MT",
    originalQty: 150,
    qty: 150,
    originalRate: 65000,
    rate: 65000,
    amount: 9750000,
    category: "Steel",
  },
  {
    id: "4",
    item: "FIN-001",
    description: "Finishing work - plastering",
    unit: "sqm",
    originalQty: 3500,
    qty: 3500,
    originalRate: 850,
    rate: 850,
    amount: 2975000,
    category: "Finishing",
  },
  {
    id: "5",
    item: "ELE-001",
    description: "Electrical installation work",
    unit: "point",
    originalQty: 200,
    qty: 200,
    originalRate: 2500,
    rate: 2500,
    amount: 500000,
    category: "Electrical",
  },
]

export function BoQSandbox() {
  const [boqData, setBoqData] = useState<BoQItem[]>(initialBoQData)
  const [selectedTender, setSelectedTender] = useState("TND-2025-001")
  const [currentSnapshot, setCurrentSnapshot] = useState("Current")
  const [editingCell, setEditingCell] = useState<{ id: string; field: string } | null>(null)

  // Calculate totals
  const totalAmount = boqData.reduce((sum, item) => sum + item.amount, 0)
  const originalTotalAmount = boqData.reduce((sum, item) => sum + item.originalQty * item.originalRate, 0)
  const totalDelta = totalAmount - originalTotalAmount
  const deltaPercentage = ((totalDelta / originalTotalAmount) * 100).toFixed(2)

  // Update amount when qty or rate changes
  useEffect(() => {
    setBoqData((prevData) =>
      prevData.map((item) => ({
        ...item,
        amount: item.qty * item.rate,
      })),
    )
  }, [])

  const handleCellEdit = (id: string, field: string, value: string) => {
    const numValue = Number.parseFloat(value) || 0
    setBoqData((prevData) =>
      prevData.map((item) => {
        if (item.id === id) {
          const updatedItem = { ...item, [field]: numValue }
          updatedItem.amount = updatedItem.qty * updatedItem.rate
          return updatedItem
        }
        return item
      }),
    )
    setEditingCell(null)
  }

  const getCellDelta = (original: number, current: number) => {
    const delta = current - original
    const percentage = original !== 0 ? ((delta / original) * 100).toFixed(1) : "0.0"
    return { delta, percentage }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
    }).format(amount)
  }

  const getCategoryTotals = () => {
    const categories = boqData.reduce(
      (acc, item) => {
        if (!acc[item.category]) {
          acc[item.category] = { amount: 0, count: 0 }
        }
        acc[item.category].amount += item.amount
        acc[item.category].count += 1
        return acc
      },
      {} as Record<string, { amount: number; count: number }>,
    )

    return Object.entries(categories).map(([category, data]) => ({
      category,
      amount: data.amount,
      count: data.count,
      percentage: ((data.amount / totalAmount) * 100).toFixed(1),
    }))
  }

  const addNewRow = () => {
    const newId = (boqData.length + 1).toString()
    const newItem: BoQItem = {
      id: newId,
      item: `NEW-${newId.padStart(3, "0")}`,
      description: "New item description",
      unit: "nos",
      originalQty: 0,
      qty: 0,
      originalRate: 0,
      rate: 0,
      amount: 0,
      category: "Miscellaneous",
    }
    setBoqData([...boqData, newItem])
  }

  const deleteRow = (id: string) => {
    setBoqData(boqData.filter((item) => item.id !== id))
  }

  return (
    <div className="h-screen flex bg-background">
      {/* Main BoQ Table */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border bg-card">
          <div>
            <h1 className="text-2xl font-bold text-foreground">BoQ Sandbox</h1>
            <p className="text-muted-foreground">Interactive quantity and rate calculations</p>
          </div>

          <div className="flex items-center gap-3">
            <Select value={selectedTender} onValueChange={setSelectedTender}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="TND-2025-001">City Metro Extension</SelectItem>
                <SelectItem value="TND-2025-002">Highway Expansion</SelectItem>
                <SelectItem value="TND-2025-003">Port Development</SelectItem>
              </SelectContent>
            </Select>

            <Select value={currentSnapshot} onValueChange={setCurrentSnapshot}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Current">Current</SelectItem>
                <SelectItem value="v1.0">Snapshot v1.0</SelectItem>
                <SelectItem value="v1.1">Snapshot v1.1</SelectItem>
              </SelectContent>
            </Select>

            <Button variant="outline" size="sm">
              <History className="h-4 w-4 mr-2" />
              Compare
            </Button>

            <Button variant="outline" size="sm">
              <Save className="h-4 w-4 mr-2" />
              Save Snapshot
            </Button>

            <Button className="gradient-primary text-white hover-lift" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export CSV
            </Button>
          </div>
        </div>

        {/* BoQ Table */}
        <div className="flex-1 overflow-auto">
          <Table>
            <TableHeader className="sticky top-0 bg-card border-b border-border">
              <TableRow>
                <TableHead className="w-20">Item Code</TableHead>
                <TableHead className="min-w-64">Description</TableHead>
                <TableHead className="w-20">Unit</TableHead>
                <TableHead className="w-24">Qty</TableHead>
                <TableHead className="w-32">Rate (₹)</TableHead>
                <TableHead className="w-32">Amount (₹)</TableHead>
                <TableHead className="w-24">Change</TableHead>
                <TableHead className="w-16">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {boqData.map((item) => {
                const qtyDelta = getCellDelta(item.originalQty, item.qty)
                const rateDelta = getCellDelta(item.originalRate, item.rate)
                const amountDelta = getCellDelta(item.originalQty * item.originalRate, item.amount)

                return (
                  <TableRow key={item.id} className="border-border/50 hover:bg-muted/30">
                    <TableCell className="font-mono text-sm">{item.item}</TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium text-foreground">{item.description}</div>
                        <Badge variant="secondary" className="text-xs mt-1">
                          {item.category}
                        </Badge>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{item.unit}</TableCell>
                    <TableCell>
                      {editingCell?.id === item.id && editingCell?.field === "qty" ? (
                        <Input
                          type="number"
                          defaultValue={item.qty}
                          className="w-20 h-8"
                          onBlur={(e) => handleCellEdit(item.id, "qty", e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              handleCellEdit(item.id, "qty", e.currentTarget.value)
                            }
                          }}
                          autoFocus
                        />
                      ) : (
                        <button
                          className="text-left hover:bg-muted/50 p-1 rounded w-full"
                          onClick={() => setEditingCell({ id: item.id, field: "qty" })}
                        >
                          <div className="font-medium">{item.qty.toLocaleString()}</div>
                          {qtyDelta.delta !== 0 && (
                            <div
                              className={`text-xs flex items-center gap-1 ${
                                qtyDelta.delta > 0 ? "text-green-600" : "text-red-600"
                              }`}
                            >
                              {qtyDelta.delta > 0 ? (
                                <TrendingUp className="h-3 w-3" />
                              ) : (
                                <TrendingDown className="h-3 w-3" />
                              )}
                              {qtyDelta.percentage}%
                            </div>
                          )}
                        </button>
                      )}
                    </TableCell>
                    <TableCell>
                      {editingCell?.id === item.id && editingCell?.field === "rate" ? (
                        <Input
                          type="number"
                          defaultValue={item.rate}
                          className="w-28 h-8"
                          onBlur={(e) => handleCellEdit(item.id, "rate", e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              handleCellEdit(item.id, "rate", e.currentTarget.value)
                            }
                          }}
                          autoFocus
                        />
                      ) : (
                        <button
                          className="text-left hover:bg-muted/50 p-1 rounded w-full"
                          onClick={() => setEditingCell({ id: item.id, field: "rate" })}
                        >
                          <div className="font-medium">{item.rate.toLocaleString()}</div>
                          {rateDelta.delta !== 0 && (
                            <div
                              className={`text-xs flex items-center gap-1 ${
                                rateDelta.delta > 0 ? "text-green-600" : "text-red-600"
                              }`}
                            >
                              {rateDelta.delta > 0 ? (
                                <TrendingUp className="h-3 w-3" />
                              ) : (
                                <TrendingDown className="h-3 w-3" />
                              )}
                              {rateDelta.percentage}%
                            </div>
                          )}
                        </button>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">{formatCurrency(item.amount)}</div>
                      {amountDelta.delta !== 0 && (
                        <div
                          className={`text-xs flex items-center gap-1 ${
                            amountDelta.delta > 0 ? "text-green-600" : "text-red-600"
                          }`}
                        >
                          {amountDelta.delta > 0 ? (
                            <TrendingUp className="h-3 w-3" />
                          ) : (
                            <TrendingDown className="h-3 w-3" />
                          )}
                          {formatCurrency(Math.abs(amountDelta.delta))}
                        </div>
                      )}
                    </TableCell>
                    <TableCell>
                      {amountDelta.delta !== 0 ? (
                        <Badge
                          variant={amountDelta.delta > 0 ? "default" : "destructive"}
                          className={`text-xs ${
                            amountDelta.delta > 0
                              ? "bg-green-500/10 text-green-600 border-green-500/20"
                              : "bg-red-500/10 text-red-600 border-red-500/20"
                          }`}
                        >
                          {amountDelta.delta > 0 ? "+" : ""}
                          {amountDelta.percentage}%
                        </Badge>
                      ) : (
                        <Badge variant="secondary" className="text-xs">
                          No change
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                        onClick={() => deleteRow(item.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>

          {/* Add Row Button */}
          <div className="p-4 border-t border-border bg-muted/20">
            <Button variant="outline" onClick={addNewRow} className="w-full bg-transparent">
              <Plus className="h-4 w-4 mr-2" />
              Add New Item
            </Button>
          </div>
        </div>
      </div>

      {/* Right Panel - Summary & Analytics */}
      <div className="w-80 border-l border-border bg-card overflow-auto">
        <ScrollArea className="h-full">
          <div className="p-6 space-y-6">
            {/* Total Summary */}
            <Card className="bg-muted/30 border-border/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-foreground flex items-center gap-2">
                  <Calculator className="h-5 w-5" />
                  Total Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Original Total</span>
                    <span className="font-medium text-foreground">{formatCurrency(originalTotalAmount)}</span>
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Current Total</span>
                    <span className="font-bold text-foreground">{formatCurrency(totalAmount)}</span>
                  </div>
                  <Separator className="my-3" />
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Net Change</span>
                    <div className="text-right">
                      <div
                        className={`font-bold ${
                          totalDelta > 0 ? "text-green-600" : totalDelta < 0 ? "text-red-600" : "text-foreground"
                        }`}
                      >
                        {totalDelta > 0 ? "+" : ""}
                        {formatCurrency(totalDelta)}
                      </div>
                      <div
                        className={`text-xs flex items-center gap-1 justify-end ${
                          totalDelta > 0 ? "text-green-600" : totalDelta < 0 ? "text-red-600" : "text-muted-foreground"
                        }`}
                      >
                        {totalDelta > 0 ? (
                          <TrendingUp className="h-3 w-3" />
                        ) : totalDelta < 0 ? (
                          <TrendingDown className="h-3 w-3" />
                        ) : null}
                        {deltaPercentage}%
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Category Breakdown */}
            <Card className="bg-muted/30 border-border/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-foreground flex items-center gap-2">
                  <FileSpreadsheet className="h-5 w-5" />
                  Category Breakdown
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {getCategoryTotals().map((category) => (
                    <div key={category.category} className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-foreground text-sm">{category.category}</div>
                        <div className="text-xs text-muted-foreground">{category.count} items</div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium text-foreground text-sm">{formatCurrency(category.amount)}</div>
                        <div className="text-xs text-muted-foreground">{category.percentage}%</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Risk Flags */}
            <Card className="bg-muted/30 border-border/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-foreground flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5" />
                  Risk Flags
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {Math.abs(Number.parseFloat(deltaPercentage)) > 10 && (
                    <div className="flex items-start gap-3 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                      <AlertTriangle className="h-4 w-4 text-yellow-600 mt-0.5" />
                      <div>
                        <div className="font-medium text-yellow-700 text-sm">High Cost Variance</div>
                        <div className="text-xs text-yellow-600">
                          Total cost changed by {Math.abs(Number.parseFloat(deltaPercentage))}%
                        </div>
                      </div>
                    </div>
                  )}

                  {boqData.some((item) => item.qty === 0 || item.rate === 0) && (
                    <div className="flex items-start gap-3 p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
                      <AlertTriangle className="h-4 w-4 text-red-600 mt-0.5" />
                      <div>
                        <div className="font-medium text-red-700 text-sm">Zero Values Detected</div>
                        <div className="text-xs text-red-600">Some items have zero quantity or rate</div>
                      </div>
                    </div>
                  )}

                  {boqData.filter((item) => item.qty !== item.originalQty || item.rate !== item.originalRate).length ===
                    0 && (
                    <div className="flex items-start gap-3 p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                      <AlertTriangle className="h-4 w-4 text-green-600 mt-0.5" />
                      <div>
                        <div className="font-medium text-green-700 text-sm">No Changes</div>
                        <div className="text-xs text-green-600">All values match original estimates</div>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Export Options */}
            <Card className="bg-muted/30 border-border/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-foreground">Export Options</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Download className="h-4 w-4 mr-2" />
                  Export to CSV
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <FileSpreadsheet className="h-4 w-4 mr-2" />
                  Export to Excel
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <GitCompare className="h-4 w-4 mr-2" />
                  Export to ERP
                </Button>
              </CardContent>
            </Card>
          </div>
        </ScrollArea>
      </div>
    </div>
  )
}
