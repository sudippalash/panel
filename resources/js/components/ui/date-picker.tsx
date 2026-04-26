import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, isWithinInterval, addMonths, subMonths, startOfWeek, endOfWeek, isValid } from "date-fns"
import { CalendarIcon, ChevronLeftIcon, ChevronRightIcon } from "lucide-react"
import * as React from "react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

interface DateRangePickerProps {
    value?: { from: Date | undefined; to: Date | undefined }
    onChange?: (value: { from: Date | undefined; to: Date | undefined }) => void
    placeholder?: string
    className?: string
    name?: string
}

function DateRangePicker({
    value,
    onChange,
    placeholder = "Select date range",
    className,
    name,
}: DateRangePickerProps) {
    const [open, setOpen] = React.useState(false)
    const [month, setMonth] = React.useState(value?.from ? new Date(value.from) : new Date())
    const [hoverDate, setHoverDate] = React.useState<Date | undefined>(undefined)

    const from = value?.from
    const to = value?.to

    const displayValue = from && to
        ? `${format(from, "MMM d, yyyy")} - ${format(to, "MMM d, yyyy")}`
        : from
        ? format(from, "MMM d, yyyy")
        : placeholder

    const days = eachDayOfInterval({
        start: startOfWeek(startOfMonth(month)),
        end: endOfWeek(endOfMonth(month)),
    })

    const handleSelect = (date: Date) => {
        if (!from || (from && to)) {
            onChange?.({ from: date, to: undefined })
        } else {
            if (date < from) {
                onChange?.({ from: date, to: from })
            } else {
                onChange?.({ from, to: date })
            }
            setOpen(false)
        }
    }

    const handleMouseEnter = (date: Date) => {
        if (from && !to) {
            setHoverDate(date)
        }
    }

    const isInRange = (date: Date) => {
        if (from && to) {
            return isWithinInterval(date, { start: from, end: to })
        }
        if (from && hoverDate && !to) {
            const start = from < hoverDate ? from : hoverDate
            const end = from < hoverDate ? hoverDate : from
            return isWithinInterval(date, { start, end })
        }
        return false
    }

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Button
                    variant="outline"
                    className={cn(
                        "w-full justify-start text-left font-normal",
                        !from && "text-muted-foreground",
                        className
                    )}
                >
                    <CalendarIcon className="mr-2 size-4" />
                    <span>{displayValue}</span>
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
                <div className="p-4">
                    <div className="flex items-center justify-between mb-4">
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => setMonth(subMonths(month, 1))}
                        >
                            <ChevronLeftIcon className="size-4" />
                        </Button>
                        <span className="text-sm font-medium">
                            {format(month, "MMMM yyyy")}
                        </span>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => setMonth(addMonths(month, 1))}
                        >
                            <ChevronRightIcon className="size-4" />
                        </Button>
                    </div>

                    <div className="grid grid-cols-7 gap-1 mb-2">
                        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
                            <div
                                key={day}
                                className="text-center text-xs text-muted-foreground py-2"
                            >
                                {day}
                            </div>
                        ))}
                    </div>

                    <div className="grid grid-cols-7 gap-1">
                        {days.map((day) => {
                            const isSelected = (from && isSameDay(day, from)) || (to && isSameDay(day, to))
                            const isRangeStart = from && isSameDay(day, from)
                            const isRangeEnd = to && isSameDay(day, to)
                            const inRange = isInRange(day)
                            const isCurrentMonth = isSameMonth(day, month)

                            return (
                                <Button
                                    key={day.toISOString()}
                                    variant="ghost"
                                    size="sm"
                                    className={cn(
                                        "h-8 w-8 p-0 font-normal",
                                        !isCurrentMonth && "text-muted-foreground/50",
                                        isSelected && "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground",
                                        inRange && !isSelected && "bg-accent",
                                        isRangeStart && "rounded-r-none",
                                        isRangeEnd && "rounded-l-none"
                                    )}
                                    onClick={() => handleSelect(day)}
                                    onMouseEnter={() => handleMouseEnter(day)}
                                    onMouseLeave={() => setHoverDate(undefined)}
                                >
                                    {format(day, "d")}
                                </Button>
                            )
                        })}
                    </div>

                    <div className="mt-4 pt-4 border-t flex justify-between">
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                                onChange?.({ from: undefined, to: undefined })
                            }}
                        >
                            Clear
                        </Button>
                        <span className="text-xs text-muted-foreground self-center">
                            {from && !to ? "Select end date" : ""}
                        </span>
                    </div>
                </div>
            </PopoverContent>
        </Popover>
    )
}

interface SingleDatePickerProps {
    value?: Date
    onChange?: (value: Date | undefined) => void
    placeholder?: string
    className?: string
    name?: string
}

function SingleDatePicker({
    value,
    onChange,
    placeholder = "Select date",
    className,
    name,
}: SingleDatePickerProps) {
    const [open, setOpen] = React.useState(false)
    const [month, setMonth] = React.useState(value ? new Date(value) : new Date())

    const days = eachDayOfInterval({
        start: startOfWeek(startOfMonth(month)),
        end: endOfWeek(endOfMonth(month)),
    })

    const handleSelect = (date: Date) => {
        onChange?.(date)
        setOpen(false)
    }

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Button
                    variant="outline"
                    className={cn(
                        "w-full justify-start text-left font-normal",
                        !value && "text-muted-foreground",
                        className
                    )}
                >
                    <CalendarIcon className="mr-2 size-4" />
                    <span>{value ? format(value, "MMM d, yyyy") : placeholder}</span>
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
                <div className="p-4">
                    <div className="flex items-center justify-between mb-4">
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => setMonth(subMonths(month, 1))}
                        >
                            <ChevronLeftIcon className="size-4" />
                        </Button>
                        <span className="text-sm font-medium">
                            {format(month, "MMMM yyyy")}
                        </span>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => setMonth(addMonths(month, 1))}
                        >
                            <ChevronRightIcon className="size-4" />
                        </Button>
                    </div>

                    <div className="grid grid-cols-7 gap-1 mb-2">
                        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
                            <div
                                key={day}
                                className="text-center text-xs text-muted-foreground py-2"
                            >
                                {day}
                            </div>
                        ))}
                    </div>

                    <div className="grid grid-cols-7 gap-1">
                        {days.map((day) => {
                            const isSelected = value && isSameDay(day, value)
                            const isCurrentMonth = isSameMonth(day, month)

                            return (
                                <Button
                                    key={day.toISOString()}
                                    variant="ghost"
                                    size="sm"
                                    className={cn(
                                        "h-8 w-8 p-0 font-normal",
                                        !isCurrentMonth && "text-muted-foreground/50",
                                        isSelected && "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground"
                                    )}
                                    onClick={() => handleSelect(day)}
                                >
                                    {format(day, "d")}
                                </Button>
                            )
                        })}
                    </div>
                </div>
            </PopoverContent>
        </Popover>
    )
}

export { DateRangePicker, SingleDatePicker }