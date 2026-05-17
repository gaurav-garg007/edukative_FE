import React from 'react'
import './input.css'
import { FaEnvelope } from 'react-icons/fa';

export const Input = ({ field, value, onChange, error }) => {

    return (<div className="form-group">
        <label htmlFor={field.name}>{field.label}</label>
        <div className="input-group">
            {field.leftIcon}
            <input
                type={field.type}
                id={field.name}
                name={field.name}
                value={value}
                onChange={onChange}
                placeholder={field.placeholder}
                className={error ? 'error' : ''}
            />
        </div>
        {error && <span className="error-message">{error}</span>}
    </div>
    );
}