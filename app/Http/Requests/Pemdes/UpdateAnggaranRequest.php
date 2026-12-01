<?php

namespace App\Http\Requests\Pemdes;

use App\Models\Anggaran;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateAnggaranRequest extends FormRequest
{
    /** @return array<string, mixed> */
    public function rules(): array
    {
        return [
            'sumber_dana' => ['required', Rule::in(Anggaran::SUMBER_DANA)],
            'pagu_anggaran' => ['required', 'numeric', 'min:0', 'max:9999999999999.99'],
        ];
    }
}
