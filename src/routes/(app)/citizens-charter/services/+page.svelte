<script lang="ts">
	import { departments } from '$lib/config';

	// form state
	let fullName = $state('');
	let contact = $state('');
	let purpose = $state('');
	let preferredDate = $state('');

	// new fields
	let licensingType = $state('Business Establishment');
	let department = $state('');
	let applicationType = $state('New Application');

	let isSubmitting = $state(false);
	let successMessage = $state('');
	let errorMessage = $state('');

	async function submitRequest(event: Event) {
		event.preventDefault();
		successMessage = '';
		errorMessage = '';

		// basic validation
		if (
			!fullName.trim() ||
			!purpose.trim() ||
			!licensingType ||
			!applicationType ||
			!preferredDate
		) {
			errorMessage = 'Please provide your full name, purpose and desired date.';
			return;
		}

		// contact validation: must be 10 digits (local number without leading 0)
		if (!contact || contact.replace(/\D/g, '').length !== 10) {
			errorMessage =
				'Please provide a valid 10-digit phone number (no leading 0). Example: 9123456789';
			return;
		}

		isSubmitting = true;

		try {
			const res = await fetch('/api/licensing/requests', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					name: fullName,
					// prepend +63 country code to the local digits
					contact: '+63' + contact,
					purpose,
					preferredDate,
					licensingType,
					applicationType
				})
			});

			if (res.ok) {
				successMessage = 'Request submitted. We will contact you soon.';
				// clear form
				fullName = '';
				contact = '';
				purpose = '';
				preferredDate = '';
				licensingType = 'Business Establishment';
				applicationType = 'New Application';

				isSubmitting = false;
			} else {
				const err = await res.json().catch(() => ({}));
				errorMessage = err?.error || 'Failed to submit request.';
				isSubmitting = false;
			}
		} catch (e) {
			console.error(e);
			errorMessage = 'Network error. Please try again later.';
			isSubmitting = false;
		}
	}
</script>

<div class="page">
	<section>
		<ol>
			<li><strong>Business Permit Processing</strong> Requirements, steps, and timelines.</li>
			<li><strong>Tax Assessment</strong> How assessments are computed and how to contest them.</li>
			<li><strong>Payment Procedures</strong> Accepted payment channels and receipt issuance.</li>
		</ol>
		<p>
			See the steps at <a href="/citizens-charter/business-permit">Business Permit</a>,
			<a href="/citizens-charter/assessor">Assessor</a> and
			<a href="/citizens-charter/treasurer">Treasurer</a>.
		</p>
	</section>

	<form onsubmit={submitRequest}>
		<h2>Request Schedule</h2>
		<label class="wide"
			>Full Name
			<input bind:value={fullName} type="text" required autocomplete="name" /></label
		>
		<label
			>Contact (phone)
			<span class="phone"
				><span>+63</span><input
					value={contact}
					type="tel"
					inputmode="numeric"
					maxlength="10"
					placeholder="9123456789"
					aria-describedby="contact-help"
					oninput={(e) => {
						contact = e.currentTarget.value.replace(/\D/g, '').slice(0, 10);
						e.currentTarget.value = contact;
					}}
				/></span
			>
			<small id="contact-help">Enter your number without leading 0.</small></label
		>
		<label
			>Department
			<select bind:value={department}>
				<option value="" disabled>Select Department</option>
				{#each departments as dept (dept.name)}<option value={dept.name}>{dept.name}</option>{/each}
			</select></label
		>
		<label
			>Licensing Type
			<select bind:value={licensingType}>
				<option>Business Establishment</option>
				<option>Transport Service</option>
			</select></label
		>
		<label
			>Application Type
			<select bind:value={applicationType}>
				<option>New Application</option>
				<option>Renewal</option>
			</select></label
		>
		<label
			>Desired Date
			<input bind:value={preferredDate} type="date" /></label
		>
		<label
			>Purpose
			<input bind:value={purpose} type="text" required /></label
		>
		<div class="send wide">
			<button type="submit" disabled={isSubmitting}
				>{isSubmitting ? 'Sending...' : 'Submit Request'}</button
			>
			<p role="status" class:bad={errorMessage}>{errorMessage || successMessage}</p>
		</div>
	</form>
</div>

<style>
	.page {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.5fr);
		align-items: start;
		gap: 1.75rem;
	}
	ol {
		counter-reset: step;
	}
	li {
		position: relative;
		padding: 0.7rem 0 0.7rem 3rem;
		border-bottom: 1px solid #c5cde0;
		counter-increment: step;
	}
	li::before {
		position: absolute;
		top: 0.8rem;
		left: 0;
		display: grid;
		width: 2.1rem;
		height: 2.1rem;
		place-items: center;
		border-radius: 50%;
		background: #181d39;
		color: #fccb04;
		content: counter(step);
		font:
			600 1rem 'Saira',
			sans-serif;
	}
	strong {
		display: block;
		font-weight: 600;
	}
	section p {
		margin-top: 0.9rem;
	}
	section a {
		font-weight: 600;
		text-decoration: underline;
		text-underline-offset: 0.25em;
	}
	form {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0.9rem 1.1rem;
		padding: 1.4rem 1.6rem 1.6rem;
		border-radius: 0.4rem;
		background: #fff;
	}
	h2,
	.wide {
		grid-column: 1 / -1;
	}
	h2 {
		font:
			600 1.4rem/1.15 'Saira',
			sans-serif;
	}
	label {
		font-weight: 600;
	}
	input,
	select {
		width: 100%;
		height: 2.65rem;
		padding: 0 0.75rem;
		margin-top: 0.25rem;
		border: 1.5px solid #8a94b2;
		border-radius: 0.35rem;
		background: #fff;
		font-size: 0.938rem;
		font-weight: 400;
		transition:
			border-color 0.2s,
			box-shadow 0.2s;
	}
	:is(input, select):focus {
		border-color: #0674a8;
		box-shadow: 0 0 0 3px #bfdcea;
		outline: 0;
	}
	.phone {
		position: relative;
		display: block;
	}
	.phone span {
		position: absolute;
		top: 0.95rem;
		left: 0.75rem;
		font-weight: 400;
	}
	.phone input {
		padding-left: 3rem;
	}
	small {
		font-size: 0.813rem;
		font-weight: 400;
	}
	.send {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.75rem 1.25rem;
	}
	.send p {
		flex: 1 1 14rem;
		color: #1f6b2b;
	}
	.send .bad {
		color: #a51d2d;
	}
	button {
		height: 2.75rem;
		padding: 0 1.3rem;
		border-radius: 0.35rem;
		background: #fccb04;
		font-weight: 600;
		transition: background 0.2s;
	}
	button:hover {
		background: #ffda3d;
	}
	button:active {
		transform: translateY(2px);
	}
	:is(button, a):focus-visible {
		outline: 3px solid #0674a8;
		outline-offset: 2px;
	}
	@media (max-width: 859px) {
		.page {
			grid-template-columns: minmax(0, 1fr);
		}
	}
	@media (max-width: 499px) {
		form {
			grid-template-columns: minmax(0, 1fr);
			padding-inline: 1.1rem;
		}
	}
</style>
