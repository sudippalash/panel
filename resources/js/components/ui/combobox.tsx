import { ChevronDownIcon, CheckIcon } from "lucide-react"
import * as React from "react"

import { cn } from "@/lib/utils"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Button } from "@/components/ui/button"

interface ComboboxOption {
    value: string
    label: string
}

interface ComboboxProps {
    value?: string
    onChange?: (value: string) => void
    options: ComboboxOption[]
    placeholder?: string
    className?: string
    name?: string
    allowClear?: boolean
}

function Combobox({
    value,
    onChange,
    options,
    placeholder = "Select option",
    className,
    name,
    allowClear = true,
}: ComboboxProps) {
    const [open, setOpen] = React.useState(false)
    const [search, setSearch] = React.useState("")

    const selectedOption = options.find((opt) => opt.value === value)

    const filteredOptions = options.filter((opt) =>
        opt.label.toLowerCase().includes(search.toLowerCase())
    )

    const handleSelect = (optionValue: string) => {
        onChange?.(optionValue)
        setOpen(false)
        setSearch("")
    }

    const handleClear = (e: React.MouseEvent) => {
        e.stopPropagation()
        onChange?.("")
    }

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Button
                    variant="outline"
                    role="combobox"
                    aria-expanded={open}
                    className={cn(
                        "w-full justify-between font-normal",
                        !value && "text-muted-foreground",
                        className
                    )}
                >
                    <span className="truncate">
                        {selectedOption?.label || placeholder}
                    </span>
                    <div className="flex items-center">
                        {allowClear && value && (
                            <span
                                onClick={handleClear}
                                className="mr-1 size-4 rounded-full flex items-center justify-center hover:bg-accent"
                            >
                                <span className="size-3.5 text-muted-foreground">×</span>
                            </span>
                        )}
                        <ChevronDownIcon className="size-4 opacity-50" />
                    </div>
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[--radix-popover-trigger-width] p-0" align="start">
                <div className="p-2">
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search..."
                        className="w-full px-3 py-2 text-sm border rounded-md outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                        autoFocus
                    />
                </div>
                <div className="max-h-60 overflow-y-auto">
                    {filteredOptions.length === 0 ? (
                        <div className="px-2 py-6 text-center text-sm text-muted-foreground">
                            No results found
                        </div>
                    ) : (
                        filteredOptions.map((option) => (
                            <button
                                key={option.value}
                                type="button"
                                onClick={() => handleSelect(option.value)}
                                className={cn(
                                    "relative flex w-full cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none hover:bg-accent",
                                    option.value === value && "bg-accent"
                                )}
                            >
                                <span className="flex-1 text-left truncate">
                                    {option.label}
                                </span>
                                {option.value === value && (
                                    <CheckIcon className="size-4 shrink-0" />
                                )}
                            </button>
                        ))
                    )}
                </div>
            </PopoverContent>
        </Popover>
    )
}

interface MultiComboboxProps {
    value?: string[]
    onChange?: (value: string[]) => void
    options: ComboboxOption[]
    placeholder?: string
    className?: string
    name?: string
}

function MultiCombobox({
    value = [],
    onChange,
    options,
    placeholder = "Select options",
    className,
    name,
}: MultiComboboxProps) {
    const [open, setOpen] = React.useState(false)
    const [search, setSearch] = React.useState("")

    const selectedOptions = options.filter((opt) => value.includes(opt.value))

    const filteredOptions = options.filter((opt) =>
        opt.label.toLowerCase().includes(search.toLowerCase())
    )

    const handleToggle = (optionValue: string) => {
        const newValue = value.includes(optionValue)
            ? value.filter((v) => v !== optionValue)
            : [...value, optionValue]
        onChange?.(newValue)
    }

    const handleRemove = (optionValue: string) => {
        onChange?.(value.filter((v) => v !== optionValue))
    }

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Button
                    variant="outline"
                    role="combobox"
                    aria-expanded={open}
                    className={cn(
                        "w-full justify-between font-normal min-h-[42px]",
                        value.length === 0 && "text-muted-foreground",
                        className
                    )}
                >
                    <div className="flex flex-wrap gap-1 flex-1">
                        {selectedOptions.length === 0 ? (
                            <span>{placeholder}</span>
                        ) : (
                            selectedOptions.map((opt) => (
                                <span
                                    key={opt.value}
                                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-accent text-xs"
                                >
                                    {opt.label}
                                    <button
                                        type="button"
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            handleRemove(opt.value)
                                        }}
                                        className="hover:text-destructive"
                                    >
                                        ×
                                    </button>
                                </span>
                            ))
                        )}
                    </div>
                    <ChevronDownIcon className="size-4 opacity-50 ml-2 shrink-0" />
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[--radix-popover-trigger-width] p-0" align="start">
                <div className="p-2">
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search..."
                        className="w-full px-3 py-2 text-sm border rounded-md outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                        autoFocus
                    />
                </div>
                <div className="max-h-60 overflow-y-auto">
                    {filteredOptions.length === 0 ? (
                        <div className="px-2 py-6 text-center text-sm text-muted-foreground">
                            No results found
                        </div>
                    ) : (
                        filteredOptions.map((option) => (
                            <button
                                key={option.value}
                                type="button"
                                onClick={() => handleToggle(option.value)}
                                className={cn(
                                    "relative flex w-full cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none hover:bg-accent",
                                    value.includes(option.value) && "bg-accent"
                                )}
                            >
                                <span
                                    className={cn(
                                        "flex h-4 w-4 items-center justify-center rounded-sm border shrink-0",
                                        value.includes(option.value)
                                            ? "bg-primary border-primary"
                                            : "border-input"
                                    )}
                                >
                                    {value.includes(option.value) && (
                                        <CheckIcon className="size-3 text-primary-foreground" />
                                    )}
                                </span>
                                <span className="flex-1 text-left truncate">
                                    {option.label}
                                </span>
                            </button>
                        ))
                    )}
                </div>
            </PopoverContent>
        </Popover>
    )
}

export { Combobox, MultiCombobox }