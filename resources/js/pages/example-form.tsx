import { Form, Head } from '@inertiajs/react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Combobox } from '@/components/ui/combobox';
import { DateRangePicker } from '@/components/ui/date-picker';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Toggle } from '@/components/ui/toggle';

const countries = [
    { value: 'us', label: 'United States' },
    { value: 'ca', label: 'Canada' },
    { value: 'uk', label: 'United Kingdom' },
    { value: 'de', label: 'Germany' },
    { value: 'fr', label: 'France' },
    { value: 'jp', label: 'Japan' },
    { value: 'au', label: 'Australia' },
    { value: 'br', label: 'Brazil' },
    { value: 'in', label: 'India' },
    { value: 'cn', label: 'China' },
];

export default function ExampleForm() {
    return (
        <>
            <Head title="Example Form" />

            <div className="max-w-2xl mx-auto space-y-6">
                <Card>
                    <CardHeader>
                        <CardTitle>All Input Types Example</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Form
                            method="post"
                            action="/example-form"
                            className="space-y-6"
                        >
                            {({ errors }) => (
                                <>
                                    <div className="grid gap-2">
                                        <Label htmlFor="text">Text Input</Label>
                                        <Input
                                            id="text"
                                            name="text"
                                            placeholder="Enter text"
                                        />
                                        <InputError message={errors.text} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="email">Email Input</Label>
                                        <Input
                                            id="email"
                                            type="email"
                                            name="email"
                                            placeholder="email@example.com"
                                        />
                                        <InputError message={errors.email} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="password">Password Input</Label>
                                        <Input
                                            id="password"
                                            type="password"
                                            name="password"
                                            placeholder="Enter password"
                                        />
                                        <InputError message={errors.password} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="number">Number Input</Label>
                                        <Input
                                            id="number"
                                            type="number"
                                            name="number"
                                            placeholder="Enter number"
                                        />
                                        <InputError message={errors.number} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="tel">Telephone Input</Label>
                                        <Input
                                            id="tel"
                                            type="tel"
                                            name="tel"
                                            placeholder="+1 (555) 000-0000"
                                        />
                                        <InputError message={errors.tel} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="url">URL Input</Label>
                                        <Input
                                            id="url"
                                            type="url"
                                            name="url"
                                            placeholder="https://example.com"
                                        />
                                        <InputError message={errors.url} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="search">Search Input</Label>
                                        <Input
                                            id="search"
                                            type="search"
                                            name="search"
                                            placeholder="Search..."
                                        />
                                        <InputError message={errors.search} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="range">Range Input</Label>
                                        <Input
                                            id="range"
                                            type="range"
                                            name="range"
                                            min="0"
                                            max="100"
                                            defaultValue="50"
                                        />
                                        <InputError message={errors.range} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="color">Color Input</Label>
                                        <Input
                                            id="color"
                                            type="color"
                                            name="color"
                                            defaultValue="#000000"
                                            className="h-12 w-full"
                                        />
                                        <InputError message={errors.color} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="date-range">Date Range</Label>
                                        <DateRangePicker name="date_range" />
                                        <InputError message={errors.date_range} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="file">File Input</Label>
                                        <Input
                                            id="file"
                                            type="file"
                                            name="file"
                                        />
                                        <InputError message={errors.file} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="hidden">Hidden Input</Label>
                                        <Input
                                            id="hidden"
                                            type="hidden"
                                            name="hidden"
                                            value="hidden_value"
                                        />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="country">Select Input</Label>
                                        <Combobox
                                            name="country"
                                            options={countries}
                                            placeholder="Select a country"
                                        />
                                        <InputError message={errors.country} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label>Checkbox Input</Label>
                                        <div className="flex items-center space-x-2">
                                            <Checkbox id="terms" name="terms" />
                                            <label
                                                htmlFor="terms"
                                                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                            >
                                                I agree to the terms
                                            </label>
                                        </div>
                                        <InputError message={errors.terms} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label>Toggle Input</Label>
                                        <Toggle id="notifications" name="notifications">
                                            Enable notifications
                                        </Toggle>
                                        <InputError message={errors.notifications} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label>Radio Inputs</Label>
                                        <div className="flex items-center space-x-4">
                                            <div className="flex items-center space-x-2">
                                                <input
                                                    type="radio"
                                                    id="option1"
                                                    name="option"
                                                    value="option1"
                                                    className="w-4 h-4"
                                                />
                                                <label htmlFor="option1">Option 1</label>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <input
                                                    type="radio"
                                                    id="option2"
                                                    name="option"
                                                    value="option2"
                                                    className="w-4 h-4"
                                                />
                                                <label htmlFor="option2">Option 2</label>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <input
                                                    type="radio"
                                                    id="option3"
                                                    name="option"
                                                    value="option3"
                                                    className="w-4 h-4"
                                                />
                                                <label htmlFor="option3">Option 3</label>
                                            </div>
                                        </div>
                                        <InputError message={errors.option} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="textarea">Textarea</Label>
                                        <textarea
                                            id="textarea"
                                            name="textarea"
                                            className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                            placeholder="Enter description"
                                            rows={4}
                                        />
                                        <InputError message={errors.textarea} />
                                    </div>

                                    <Button type="submit">Submit</Button>
                                </>
                            )}
                        </Form>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

ExampleForm.layout = {
    breadcrumbs: [
        {
            title: 'Example Form',
            href: '/example-form',
        },
    ],
};