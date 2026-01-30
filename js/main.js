/**
 * Out to Lunch Productions - Main JavaScript
 * Vanilla JS replacement for jQuery functionality
 */

document.addEventListener('DOMContentLoaded', () => {
	const portfolioImages = document.querySelectorAll('.portfolio-image');
	const saveTopPosition = [];

	function resizePortfolioContainers() {
		portfolioImages.forEach((container, i) => {
			// Set container height based on aspect ratio (1.942)
			const containerWidth = container.offsetWidth;
			const containerHeight = containerWidth / 1.942;
			container.style.height = containerHeight + 'px';

			// Initialize position array for this item
			if (!saveTopPosition[i]) {
				saveTopPosition[i] = [];
			}

			// Resize the image wrapper
			const heroWrapper = container.querySelector('.hero-image-wrapper');
			if (heroWrapper) {
				heroWrapper.style.height = containerHeight + 'px';
				heroWrapper.style.width = containerWidth + 'px';
			}

			// Position the title vertically
			const title = container.querySelector('.meta-data.title');
			if (title) {
				const titleHeight = title.offsetHeight;
				const titleExtraSpace = containerHeight - titleHeight;
				const titleTopPosition = titleExtraSpace / 2;
				title.style.top = titleTopPosition + 'px';
				saveTopPosition[i][0] = titleTopPosition;
			}

			// Position the description vertically and hide it
			const description = container.querySelector('.meta-data.description');
			if (description) {
				const descriptionHeight = description.offsetHeight;
				const descExtraSpace = containerHeight - descriptionHeight;
				const descTopPosition = descExtraSpace / 2;
				description.style.top = descTopPosition + 'px';
				description.style.opacity = '0';
				description.style.display = 'none';
				saveTopPosition[i][1] = descTopPosition;
			}
		});
	}

	// Initial resize
	resizePortfolioContainers();

	// Resize on window resize
	window.addEventListener('resize', resizePortfolioContainers);

	// Hover effects
	portfolioImages.forEach((container, index) => {
		const title = container.querySelector('.meta-data.title');
		const description = container.querySelector('.meta-data.description');

		if (!title || !description) return;

		container.addEventListener('mouseenter', () => {
			const topPositionArray = saveTopPosition[index];
			const isNarrow = window.innerWidth < 820;

			if (isNarrow) {
				// Narrow viewport: fade only
				description.style.display = 'block';
				description.style.top = topPositionArray[1] + 'px';
				// Trigger reflow for transition
				description.offsetHeight;
				description.style.opacity = '1';
				title.style.opacity = '0';
			} else {
				// Wide viewport: slide + fade
				description.style.display = 'block';
				description.style.top = '10em';
				description.style.opacity = '0';
				// Trigger reflow for transition
				description.offsetHeight;
				description.style.top = topPositionArray[1] + 'px';
				description.style.opacity = '1';
				title.style.top = '-5em';
				title.style.opacity = '0';
			}
		});

		container.addEventListener('mouseleave', () => {
			const topPositionArray = saveTopPosition[index];
			const isNarrow = window.innerWidth < 820;

			if (isNarrow) {
				description.style.opacity = '0';
				title.style.opacity = '1';
			} else {
				description.style.top = '10em';
				description.style.opacity = '0';
				title.style.top = topPositionArray[0] + 'px';
				title.style.opacity = '1';
			}

			// Hide description after transition completes
			setTimeout(() => {
				if (description.style.opacity === '0') {
					description.style.display = 'none';
				}
			}, 250);
		});
	});

	// Bounce animation for titles
	function bounceThemAll() {
		portfolioImages.forEach((container, index) => {
			const title = container.querySelector('.meta-data.title');
			if (!title || !saveTopPosition[index]) return;

			const targetTopPosition = saveTopPosition[index][0];
			const delay = index * 100;

			setTimeout(() => {
				// Bounce up
				title.style.top = (targetTopPosition - 10) + 'px';
				setTimeout(() => {
					// Bounce back down
					title.style.top = targetTopPosition + 'px';
				}, 100);
			}, delay);
		});
	}

	// Initial bounce after 500ms
	setTimeout(bounceThemAll, 500);

	// Idle timer - bounce titles after 5 seconds of inactivity
	let idleTimeout;
	const resetIdleTimer = () => {
		clearTimeout(idleTimeout);
		idleTimeout = setTimeout(bounceThemAll, 5000);
	};

	// Listen for user activity
	['mousemove', 'keydown', 'mousedown', 'touchstart'].forEach(evt => {
		document.addEventListener(evt, resetIdleTimer);
	});

	// Start the idle timer
	resetIdleTimer();

	// Handle uneven last portfolio item
	const lastPortfolioImage = document.querySelector('.portfolio-image:last-of-type');
	if (lastPortfolioImage && lastPortfolioImage.classList.contains('alpha')) {
		lastPortfolioImage.classList.add('uneven');
	}
});
